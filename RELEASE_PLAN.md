# Android Release Plan: Voiding App 🚀🤖

This document outlines the step-by-step process to package, build, and submit the Voiding App to the Google Play Store using Expo EAS.

## 1. Prerequisites
- [ ] **Google Play Console Account:** You need a developer account ($25 one-time fee).
- [ ] **EAS CLI:** Installed locally (`npm install -g eas-cli`).
- [ ] **Logo/Assets:** We have confirmed the adaptive icons exist in `assets/images`.

## 2. EAS Configuration
We need to initialize EAS for the project. This will create `eas.json`.

```bash
eas init --id <your-project-id> # Or just run 'eas build:configure'
```

### Planned `eas.json` Structure:
- **Development:** For local testing on simulators/devices.
- **Preview:** For internal testing (APK for side-loading).
- **Production:** For Play Store submission (AAB format).

## 3. App Store Presence & Metadata
Android requires specific metadata for health apps, **especially with Health Connect**:

- [ ] **Privacy Policy:** **CRITICAL.** Must explicitly state that you write/read from Health Connect. Host at `voidingapp.com/privacy`.
- [ ] **Health Connect Declaration:** In Console > App Content > Health Apps. You must declare why you need `READ_HYDRATION` and `WRITE_HYDRATION`.
  - *Reason:* "To allow users to sync their daily water intake logged in the app with other health services."
- [ ] **App Category:** Medical / Health & Fitness.
- [ ] **Content Rating:** Questionnaire to be completed in Google Play Console.
- [ ] **Screenshots:** Need 7-inch and 10-inch tablet screenshots + phone screenshots.

## 4. Building the App bundle
The production build will generate an `.aab` file, which is the required format for the Play Store.

```bash
# Production build
eas build --platform android --profile production
```

## 5. Play Store Submission
Once the build is complete, we can submit it:

1. **Manual Upload:** Download the `.aab` from Expo and upload it to the Google Play Console.
2. **Automated Submission:** Use EAS Submit.
   ```bash
   eas submit --platform android
   ```

## 6. Development Checklist (Last Scan)
- [x] **Package Name:** `com.voidingapp.clinical` set in `app.json`.
- [x] **Version Code:** Starting at `1.0.0`.
- [x] **Permissions:** Check if `expo-sharing` and `expo-print` need extra declarations in `AndroidManifest` (Expo usually handles this).
- [x] **Icons:** Adaptive icons verified.

---
**Next Action:** Create the `eas.json` file. Shall I proceed with creating the configuration?
