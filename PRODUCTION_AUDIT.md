# Production Release Readiness Audit 🚀

**Date:** February 4, 2026  
**Target:** Google Play Store & Apple App Store  
**Status:** ⚠️ BLOCKERS IDENTIFIED

---

## ❌ CRITICAL BLOCKERS (Must Fix Before Release)

### 1. **Splash Screen Configuration Mismatch**
- **Issue:** `app.json` splash config shows white/black background, but code uses yellow (`#eebd2b`)
- **Impact:** Users will see a jarring white→yellow flash on app launch
- **Fix Required:** Update `app.json` splash backgroundColor to `#eebd2b`
- **Location:** `app.json` lines 40-46

### 2. **Missing App Store Assets**
- **Issue:** No App Store screenshots prepared
- **Impact:** Cannot submit to stores without screenshots
- **Fix Required:** 
  - iOS: 6.5" iPhone screenshots (minimum 3)
  - Android: Phone + 7" + 10" tablet screenshots
- **Priority:** HIGH

### 3. **Privacy Policy Not Hosted**
- **Issue:** Template exists (`PRIVACY_POLICY_TEMPLATE.md`) but not publicly accessible
- **Impact:** INSTANT REJECTION from both stores (Health Connect/HealthKit requirement)
- **Fix Required:** Host at a public URL (e.g., GitHub Pages, Notion, or custom domain)
- **Priority:** CRITICAL

### 4. **App Name Inconsistency**
- **Issue:** Code shows "VoidLog" but `app.json` still says "voiding-app"
- **Impact:** Confusing branding, store listing won't match app
- **Fix Required:** Update `app.json` name field to "VoidLog"
- **Location:** `app.json` line 3

### 5. **Health Connect Permissions Declaration Missing**
- **Issue:** Android manifest doesn't explicitly declare Health Connect permissions
- **Impact:** App may crash or be rejected by Play Store
- **Fix Required:** Add to `app.json`:
  ```json
  "android": {
    "permissions": [
      "android.permission.health.READ_HYDRATION",
      "android.permission.health.WRITE_HYDRATION"
    ]
  }
  ```

---

## ⚠️ WARNINGS (Should Fix, Not Blockers)

### 6. **Splash Screen Asset Quality**
- **Current:** Using placeholder "target" icon (`splash-icon.png`)
- **Recommendation:** Replace with actual branded logo
- **Impact:** Looks unprofessional

### 7. **iOS Build Not Tested**
- **Issue:** HealthKit integration never tested on real device/dev build
- **Risk:** May crash on production iOS devices
- **Recommendation:** Run `npx expo run:ios` to verify before submitting

### 8. **No App Description/Keywords**
- **Issue:** Missing store listing copy
- **Impact:** Poor discoverability in stores
- **Recommendation:** Prepare 80-character short description + 4000-character full description

### 9. **Version/Build Number Strategy**
- **Current:** Using `autoIncrement` in EAS
- **Warning:** First build will be `1.0.0 (1)` - confirm this is intentional
- **Recommendation:** Consider starting at `1.0.0 (100)` for flexibility

---

## ✅ PASSING CHECKS

- [x] Bundle identifiers configured (`com.voidingapp.clinical`)
- [x] EAS project linked (`59a3ae09-7977-4601-8f91-ec62579fcd6c`)
- [x] Adaptive icons present (Android)
- [x] Health permissions strings defined (iOS)
- [x] TypeScript compilation clean
- [x] Build configuration valid (`eas.json`)
- [x] Minimum SDK requirements met (Android 26+)

---

## 📋 PRE-SUBMISSION CHECKLIST

### Google Play Store
- [ ] Privacy Policy URL added to Console
- [ ] Health Connect declaration completed in Console
- [ ] Content rating questionnaire completed
- [ ] Screenshots uploaded (3 sizes minimum)
- [ ] App description written
- [ ] Feature graphic created (1024x500)
- [ ] Store listing reviewed

### Apple App Store
- [ ] Privacy Policy URL added to App Store Connect
- [ ] HealthKit usage justification written
- [ ] App Review Information completed
- [ ] Screenshots uploaded (6.5" + 6.7" + iPad)
- [ ] App description written
- [ ] Keywords optimized (100 characters max)
- [ ] App Store icon uploaded (1024x1024)

---

## 🎯 RECOMMENDED ACTION PLAN

**Phase 1: Critical Fixes (2-3 hours)**
1. Update `app.json` branding (name + splash color)
2. Host Privacy Policy publicly
3. Add Android Health Connect permissions
4. Replace splash icon with branded asset

**Phase 2: Store Prep (4-6 hours)**
5. Take screenshots on simulators
6. Write store descriptions
7. Create feature graphics
8. Complete store questionnaires

**Phase 3: Build & Test (1-2 hours)**
9. Run `eas build --platform ios --profile production`
10. Run `eas build --platform android --profile production`
11. Test .ipa on TestFlight
12. Test .aab on internal testing track

**Phase 4: Submit (30 mins)**
13. Upload to App Store Connect
14. Upload to Google Play Console
15. Submit for review

---

## 🚨 ESTIMATED TIME TO PRODUCTION READY: 8-12 hours

**Fastest Path to Launch:**
- Fix blockers 1, 3, 4, 5 (2 hours)
- Minimal screenshots (1 hour)
- Basic store copy (30 mins)
- Build + submit (1 hour)
= **4.5 hours minimum**
