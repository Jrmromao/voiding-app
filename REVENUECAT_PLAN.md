# RevenueCat Integration Plan: No-DB Paywall 💰🔓

This document outlines the step-by-step plan to integrate in-app subscriptions using RevenueCat without a backend database.

## 1. Accounts & Configuration (External)
Before coding, we need to set up the infrastructure.

- [ ] **RevenueCat Account:** create a project for "Voiding App".
- [ ] **App Store Connect (iOS):**
    - [ ] Create an "In-App Purchase" (Auto-Renewable Subscription).
    - [ ] Reference Name: "Voiding Pro Yearly".
    - [ ] Product ID: `com.voidingapp.pro.yearly`.
    - [ ] Price: $29.99 / year.
- [ ] **Google Play Console (Android):**
    - [ ] Create a Subscription.
    - [ ] Product ID: `voiding_pro_yearly`.
- [ ] **Link Keys:** Add Apple App Store Shared Secret and Google Service Account JSON to RevenueCat.

## 2. Dependencies & Code Structure
- [ ] **Install SDK:** `react-native-purchases`.
- [ ] **Config Plugin:** Add any necessary build plugins to `app.json` (usually handled automatically, but check for Android billing permissions).

## 3. The `ProContext` (State Management)
We will create a Context Provider `ProProvider` that wraps the app. This is the "brain" of the paywall.

*   **State:** `isPro` (boolean), `customerInfo` (object).
*   **On Launch:** Initialize RevenueCat with the public API Key.
*   **Check Status:** Check if `customerInfo.entitlements.active['pro_access']` is true.
*   **Functions:** `restorePurchases()`, `purchasePackage(package)`.

## 4. The Paywall UI (New Screen)
We need a sales page to convert users.
*   **Route:** `app/paywall.tsx` (Use `presentation: 'modal'`).
*   **Design:**
    *   **Headline:** "Unlock Complete Health Insights."
    *   **Features List:**
        *   ✅ Unlimited History (vs 3 days).
        *   ✅ Clinical PDF Reports.
        *   ✅ Advanced Trend Analytics.
        *   ✅ Support Future Development.
    *   **Price:** Display the price dynamically fetched from RevenueCat.
    *   **Buttons:** "Subscribe for $29.99/yr" and "Restore Purchases".
    *   **Legal:** Links to Terms of Use & Privacy Policy (Required by Apple).

## 5. Locking Features (The Logic)
We will wrap "Premium" features with a check: `if (!isPro) return router.push('/paywall');`

*   **Target 1: Reports.** In `profile.tsx`, when tapping "Export Medical Report", check rights.
*   **Target 2: Trends.** In `trends.tsx`, allow `Day` view, but lock `Week` and `Month` views (or overlay a blur).

## 6. Testing (Sandbox)
*   **iOS:** Use a Sandbox Tester Account in TestFlight or Simulator (works in Simulator with configuration file).
*   **Android:** Use "License Testing" emails in Play Console.

## 7. Execution Checklist
- [ ] Install `react-native-purchases`.
- [ ] Create `context/ProContext.tsx`.
- [ ] Wrap `_layout.tsx` with `ProProvider`.
- [ ] Build `app/paywall.tsx`.
- [ ] Add locks to `profile.tsx` (Reports).
- [ ] Add locks to `trends.tsx` (Monthly view).
