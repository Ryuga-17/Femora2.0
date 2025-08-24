# 🔒 Repository Security Checklist

## 🚨 **CRITICAL - DO NOT PUSH THESE FILES!**

### **Environment & API Keys**
- [ ] `.env` - Contains API keys and secrets
- [ ] `.env.backup` - Backup of sensitive data
- [ ] `.env.local`, `.env.development`, `.env.production`

### **Firebase & Google Cloud Credentials**
- [ ] `config/femora-5d93e-firebase-adminsdk-fbsvc-0715bccab2.json`
- [ ] `mora/mora-873a4-firebase-adminsdk-fbsvc-497b0105d2.json`
- [ ] `client_secret_*.json` - Google OAuth secrets
- [ ] `client_*.plist` - iOS OAuth configs
- [ ] `firebase-debug.log` - Debug logs with sensitive info

### **API Keys & Secrets**
- [ ] `GOOGLE_API_KEY` in any file
- [ ] `JWT_SECRET_KEY` in any file
- [ ] `ENCRYPTION_KEY` in any file
- [ ] Database connection strings
- [ ] Any hardcoded passwords or tokens

## ✅ **SAFE TO PUSH - These files are OK**

### **Configuration Files (Safe)**
- [x] `package.json` - Dependencies only
- [x] `tsconfig.json` - TypeScript config
- [x] `tailwind.config.js` - Styling config
- [x] `firebase.json` - Firebase project config (no secrets)
- [x] `firestore.rules` - Security rules (no secrets)
- [x] `app.json` - Expo app config

### **Source Code (Safe)**
- [x] All `.tsx`, `.ts`, `.js` files
- [x] All `.py` files
- [x] Documentation files (`.md`)
- [x] Component files

## 🛡️ **Security Measures Implemented**

### **1. .gitignore Protection**
- ✅ `.env*` files excluded
- ✅ `*firebase-adminsdk-*.json` excluded
- ✅ `client_secret_*.json` excluded
- ✅ `__pycache__/` excluded
- ✅ `*.pyc` files excluded
- ✅ `*.log` files excluded

### **2. Git Tracking Removed**
- ✅ `.env` files removed from tracking
- ✅ Firebase admin SDK files removed
- ✅ Client secret files removed
- ✅ Python cache files removed

### **3. Template Files Created**
- ✅ `.env.example` (create this for users)
- ✅ `config/firebase.example.ts` (create this)

## 📋 **Pre-Push Checklist**

Before pushing to your new repository:

1. **Check for sensitive files:**
   ```bash
   git status
   git diff --cached
   ```

2. **Verify no secrets in code:**
   ```bash
   grep -r "GOOGLE_API_KEY" . --exclude-dir=node_modules
   grep -r "JWT_SECRET" . --exclude-dir=node_modules
   grep -r "ENCRYPTION_KEY" . --exclude-dir=node_modules
   ```

3. **Check for environment variables:**
   ```bash
   grep -r "process.env" . --exclude-dir=node_modules
   ```

4. **Verify .gitignore is working:**
   ```bash
   git check-ignore .env
   git check-ignore config/*-firebase-adminsdk-*.json
   ```

## 🔧 **Setup Instructions for New Users**

### **1. Clone the repository**
```bash
git clone <your-repo-url>
cd Femora
```

### **2. Create environment file**
```bash
cp .env.example .env
# Edit .env with your actual API keys
```

### **3. Install dependencies**
```bash
npm install
cd mora && pip install -r requirements.txt
```

### **4. Configure Firebase**
```bash
# Copy your Firebase admin SDK file to config/
cp your-firebase-admin-sdk.json config/
```

## 🚨 **Emergency Actions if Secrets are Exposed**

If you accidentally push sensitive information:

1. **Immediately revoke exposed API keys**
2. **Rotate Firebase admin SDK keys**
3. **Check git history for exposed secrets**
4. **Consider repository as compromised**
5. **Create new repository with clean history**

## 📞 **Security Contacts**

- **Google Cloud**: Revoke API keys immediately
- **Firebase**: Rotate admin SDK credentials
- **GitHub**: Report security incident if needed

---

**Remember: When in doubt, DON'T PUSH! It's better to be safe than sorry.**
