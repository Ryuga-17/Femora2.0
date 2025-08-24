#!/usr/bin/env python3
"""
Secure Image Pipeline for Breast Scan AI
Handles image capture, encryption, and local secure storage
"""

import cv2
import numpy as np
import base64
import secrets
import logging
from datetime import datetime
import os
import time
from typing import Optional, Tuple, Dict, Any

# Configure logging
logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)

class ImageEncryptor:
    """Handles image encryption without format conversion"""
    
    def __init__(self, key_b64: str):
        """
        Initialize with base64 encoded encryption key
        
        Args:
            key_b64: Base64 encoded 32-byte key for AES-256
        """
        self.key = base64.b64decode(key_b64)
        if len(self.key) != 32:
            raise ValueError("Encryption key must be 32 bytes for AES-256")
        logger.info("ImageEncryptor initialized with valid key")
    
    def encrypt_image_array(self, image_array: np.ndarray) -> bytes:
        """
        Encrypt image array directly without PNG/JPEG conversion
        
        Args:
            image_array: NumPy array of image (H, W, C)
            
        Returns:
            Encrypted image bytes
        """
        try:
            # Convert NumPy array to bytes directly
            image_bytes = image_array.tobytes()
            
            # Encrypt the raw bytes
            encrypted_bytes = self.encrypt_image(image_bytes)
            
            logger.info(f"Image array encrypted directly: {len(encrypted_bytes)} bytes")
            return encrypted_bytes
            
        except Exception as e:
            logger.error(f"Failed to encrypt image array: {e}")
            raise
    
    def encrypt_image(self, image_bytes: bytes) -> bytes:
        """
        Encrypt image bytes using AES-256
        
        Args:
            image_bytes: Raw image bytes
            
        Returns:
            Encrypted image bytes
        """
        try:
            from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
            from cryptography.hazmat.primitives import padding
            
            # Generate random IV
            iv = secrets.token_bytes(16)
            
            # Create cipher
            cipher = Cipher(algorithms.AES(self.key), modes.CBC(iv))
            encryptor = cipher.encryptor()
            
            # Pad data
            padder = padding.PKCS7(128).padder()
            padded_data = padder.update(image_bytes) + padder.finalize()
            
            # Encrypt
            encrypted_data = encryptor.update(padded_data) + encryptor.finalize()
            
            # Combine IV + encrypted data
            result = iv + encrypted_data
            
            logger.info(f"Image encrypted successfully: {len(result)} bytes")
            return result
            
        except Exception as e:
            logger.error(f"Failed to encrypt image: {e}")
            raise
    
    def decrypt_image(self, encrypted_bytes: bytes) -> bytes:
        """
        Decrypt image bytes using AES-256
        
        Args:
            encrypted_bytes: Encrypted image bytes (IV + encrypted data)
            
        Returns:
            Decrypted image bytes
        """
        try:
            from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
            from cryptography.hazmat.primitives import padding
            
            # Extract IV (first 16 bytes)
            iv = encrypted_bytes[:16]
            encrypted_data = encrypted_bytes[16:]
            
            # Create cipher
            cipher = Cipher(algorithms.AES(self.key), modes.CBC(iv))
            decryptor = cipher.decryptor()
            
            # Decrypt
            decrypted_data = decryptor.update(encrypted_data) + decryptor.finalize()
            
            # Remove padding
            unpadder = padding.PKCS7(128).unpadder()
            result = unpadder.update(decrypted_data) + unpadder.finalize()
            
            logger.info(f"Image decrypted successfully: {len(result)} bytes")
            return result
            
        except Exception as e:
            logger.error(f"Failed to decrypt image: {e}")
            raise

class SecureImagePipeline:
    """Handles image encryption and storage (local + cloud)"""
    
    def __init__(self, encryption_key: str, gcs_bucket: str = None):
        self.encryptor = ImageEncryptor(encryption_key)
        self.gcs_bucket = gcs_bucket
        if gcs_bucket:
            try:
                import google.cloud.storage
                self.storage_client = google.cloud.storage.Client()
                self.bucket = self.storage_client.bucket(gcs_bucket)
                logger.info(f"GCS bucket initialized: {gcs_bucket}")
            except ImportError:
                logger.warning("Google Cloud Storage not available")
                self.bucket = None
        else:
            self.bucket = None
    
    def generate_unique_id(self, user_id: str, prefix: str = "scan") -> str:
        """Generate unique ID for scans, images, etc."""
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S_%f")
        random_suffix = secrets.token_hex(4)
        return f"{prefix}_{user_id}_{timestamp}_{random_suffix}"
    
    def process_and_store(self, image_array: np.ndarray, user_id: str, scan_id: str = None) -> Dict[str, Any]:
        """
        Process image and store both locally and in cloud with unique IDs
        
        Args:
            image_array: Image as NumPy array
            user_id: Firebase user ID
            scan_id: Optional scan ID (will generate if not provided)
            
        Returns:
            Dictionary with storage information and unique IDs
        """
        try:
            # Generate scan ID if not provided
            if scan_id is None:
                scan_id = self.generate_unique_id(user_id, "scan")
            
            # Generate unique image ID
            image_id = f"{scan_id}_img_{int(time.time() * 1000)}"
            
            # Encrypt image array directly (no PNG/JPEG conversion)
            encrypted_bytes = self.encryptor.encrypt_image_array(image_array)
            
            # Save encrypted binary data locally
            local_filename = f"{image_id}.enc"
            with open(local_filename, 'wb') as f:
                f.write(encrypted_bytes)
            
            # Upload to cloud storage if available
            cloud_path = None
            if self.bucket:
                cloud_filename = f"ai_training/{user_id}/{scan_id}/{image_id}.enc"
                blob = self.bucket.blob(cloud_filename)
                blob.upload_from_string(encrypted_bytes)
                cloud_path = f"gs://{self.gcs_bucket}/{cloud_filename}"
                logger.info(f"Image uploaded to cloud: {cloud_path}")
            
            logger.info(f"Image processed and stored: {local_filename}")
            
            return {
                "scan_id": scan_id,
                "image_id": image_id,
                "local_filename": local_filename,
                "cloud_path": cloud_path,
                "encrypted_size": len(encrypted_bytes),
                "timestamp": datetime.now().isoformat()
            }
            
        except Exception as e:
            logger.error(f"Failed to process and store image: {e}")
            raise
    
    def run_once(self, filename: str = None) -> str:
        """
        Run the complete pipeline: capture -> process -> store locally
        
        Args:
            filename: Optional filename for the image
            
        Returns:
            Local filename of the encrypted image
        """
        try:
            logger.info("Starting secure image pipeline")
            
            # Capture image
            image_array = self.capture_image()
            
            # Process and store locally
            local_filename = self.process_and_store(image_array, filename)
            
            logger.info(f"Pipeline completed successfully: {local_filename}")
            return local_filename
            
        except Exception as e:
            logger.error(f"Pipeline failed: {e}")
            raise
    
    def __del__(self):
        """Cleanup on destruction"""
        self._release_camera()

# Convenience function for quick testing
def quick_capture_and_store(key_b64: str, filename: str = None) -> str:
    """
    Quick function to capture and store an image locally
    
    Args:
        key_b64: Base64 encoded encryption key
        filename: Optional filename
        
    Returns:
        Local filename of the encrypted image
    """
    pipeline = SecureImagePipeline(key_b64)
    try:
        return pipeline.process_and_store(
            pipeline.capture_image(), 
            filename
        )
    finally:
        del pipeline

if __name__ == "__main__":
    # Example usage
    print("Secure Image Pipeline - Encrypted Binary Storage Only")
    print("This pipeline stores images as encrypted binary data (no PNG/JPEG formats)")
