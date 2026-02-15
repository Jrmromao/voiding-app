# Play Store Launch Checklist 🚀

**App Name:** Voiding  
**Date:** February 7, 2026  
**Status:** 🟡 IN PROGRESS

---

## ✅ COMPLETED

### Branding & Assets
- [x] App name updated to "Voiding"
- [x] Splash screen background color fixed (#eebd2b)
- [x] Custom animated splash screen with logo
- [x] App icon (1024x1024) - golden droplet logo
- [x] Android adaptive icons (foreground, background, monochrome)
- [x] Splash icon - white outline droplet

### Configuration
- [x] Android Health Connect permissions added
- [x] Bundle identifier: `com.voidingapp.clinical`
- [x] EAS project linked
- [x] Build profiles configured (production)

### Features
- [x] Volume estimates added (50-150ml, 150-300ml, 300-500ml)
- [x] Void tracking with clinical standards
- [x] Bowel movement tracking
- [x] Trends and charts
- [x] Health Connect integration
- [x] HealthKit integration (iOS)

---

## 🔴 CRITICAL BLOCKERS

### 1. Privacy Policy Hosting
- **Status:** ❌ NOT DONE
- **Action:** Host `PRIVACY_POLICY_TEMPLATE.md` publicly
- **Options:**
  - GitHub Pages (free, easy)
  - Notion (public page)
  - Custom domain (voiding.app)
- **Required for:** Both Play Store and App Store

### 2. App Store Screenshots
- **Status:** ❌ NOT DONE
- **Required:**
  - **Android:** Phone (1080x1920 or higher)
  - **iOS:** 6.5" iPhone (1284x2778)
- **Minimum:** 2 screenshots per platform
- **Recommendation:** 4-6 screenshots showing key features

---

## ⚠️ IMPORTANT (Should Complete)

### 3. Store Listing Content
- **Status:** ❌ NOT DONE
- **Short Description (80 chars):**
  ```
  Clinical bladder diary for tracking voiding, hydration, and bowel movements
  ```
- **Full Description:** Need to write
- **Keywords:** voiding, bladder, diary, hydration, clinical, urology

### 4. Feature Graphic (Android)
- **Status:** ❌ NOT DONE
- **Size:** 1024x500px
- **Content:** App name + logo + tagline

### 5. Content Rating
- **Status:** ❌ NOT DONE
- **Category:** Medical/Health
- **Rating:** Likely E (Everyone) or T (Teen)

---

## 📱 BUILD & TEST

### Android Build
```bash
# Production build
eas build --platform android --profile production

# After build completes, test on device or internal testing
```

### iOS Build
```bash
# Production build
eas build --platform ios --profile production

# Upload to TestFlight for testing
eas submit --platform ios
```

---

## 🎯 LAUNCH SEQUENCE

### Step 1: Privacy Policy (30 mins)
1. Host privacy policy at public URL
2. Update app.json with privacy policy URL
3. Test URL accessibility

### Step 2: Screenshots (1-2 hours)
1. Open app in simulator/emulator
2. Navigate to key screens:
   - Dashboard with void logging
   - Trends/charts
   - Activity log
   - Settings
3. Take screenshots (use built-in tools)
4. Optional: Add captions/annotations

### Step 3: Store Listings (1 hour)
1. Write app descriptions
2. Create feature graphic
3. Complete content rating questionnaire
4. Add keywords/categories

### Step 4: Build (30 mins)
1. Run production builds for both platforms
2. Wait for builds to complete (~15-20 mins)
3. Download and test locally

### Step 5: Submit (30 mins)
1. Upload to Google Play Console
2. Upload to App Store Connect
3. Complete store-specific forms
4. Submit for review

---

## 📝 STORE COPY TEMPLATES

### Short Description
```
Clinical bladder diary for tracking voiding, hydration, and bowel movements
```

### Full Description (Draft)
```
Voiding is a clinical bladder diary app designed for patients and healthcare providers to track urinary patterns, hydration, and bowel movements.

KEY FEATURES:
• Quick void logging with volume estimates (50-500ml)
• Bowel movement tracking
• Hydration monitoring with Health Connect/HealthKit sync
• Daily, weekly, and monthly trends
• Exportable PDF reports for clinical use
• Privacy-focused: all data stored locally

CLINICAL STANDARDS:
Volume estimates based on urology best practices:
- Small: 50-150ml
- Medium: 150-300ml
- Large: 300-500ml

PERFECT FOR:
• Bladder diary tracking
• Overactive bladder management
• Post-surgical monitoring
• Fluid intake/output tracking
• Clinical consultations

PRIVACY & SECURITY:
All data is stored locally on your device. Optional Health Connect/HealthKit integration for hydration tracking.

No account required. Your health data stays private.
```

---

## ⏱️ ESTIMATED TIME TO LAUNCH

- **Fastest path:** 3-4 hours (privacy policy + minimal screenshots + build)
- **Recommended:** 6-8 hours (complete all items above)
- **Review time:** 1-3 days (Google), 1-7 days (Apple)

---

## 🚀 NEXT STEPS

**What would you like to tackle first?**

1. **Privacy Policy** - Host it publicly (quickest blocker to fix)
2. **Screenshots** - Take app screenshots for store listings
3. **Build** - Create production builds now, handle store prep later
4. **Store Copy** - Write descriptions and prepare graphics

Let me know and I'll help you complete it! 🎯
