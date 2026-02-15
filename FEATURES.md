# Voiding App: Feature Inventory 📋🚀

A comprehensive list of all production-ready features currently implemented in the build.

## 💧 Core Hydration Tracking
- **Smart Dashboard:** Real-time "Hydration Balance" card showing daily progress vs. goal.
- **Quick Logging:** One-tap buttons for rapid entry (+250ml, +500ml).
- **Daily Reset:** Activity resets automatically at midnight while preserving history.
- **Goal Adjustment:** Dynamic daily goal setting (e.g., 2000ml default) directly from the dashboard.
- **Apple Health Sync:** (iOS) Automatic 2-way sync of water intake with Apple HealthKit.

## 🚽 Clinical Voiding & Bowel Logs
- **Voiding Logger:**
    - Size Estimation: Small / Medium / Large buttons.
    - Timestamping: Exact time capture for clinical accuracy.
    - Tagging: Visual categorization (green for normal, others for outliers).
- **Bowel Movement Logger:**
    - Bristol Scale Simplified: Hard / Normal / Soft classifications.
    - Clinical Relevance: Useful for identifying constipation or other irregularities.
- **Activity Feed:** A chronological list of all daily events with correct timestamps.

## 📊 Trends & Analytics
- **Multi-Period Viewing:**
    - **Daily:** 3-hour breakdown of hydration.
    - **Weekly:** Last 7 days comparison.
    - **Monthly:** 4-week trend analysis.
- **Interactive Charts:** Custom-built `SimpleBarChart` that is robust, responsive, and aesthetic.
- **Insight Cards:** "Quick Insights" providing automated feedback (e.g., "Great job meeting your goal!").
- **Goal Analysis:** Visual indicators showing if the daily target was met for previous days.

## 📄 Medical Reporting (PDF)
- **Clinical Grade Report:** Generates a professional PDF document suitable for doctors.
- **Header Metadata:** Includes Patient Name, Report ID, and Date of Birth context.
- **Statistical Summary:** Aggregates Total Volume, Void Count, and Bowel Movements.
- **Detailed Logs:** Precise table of the last 30 activities.
- **Smart Sharing:**
    - Auto-attaches to email if Mail is configured.
    - Falls back to native system share (Save to Files, Print, AirDrop).

## 🛡️ Data Security & Backup
- **Privacy First:** 100% Local Storage. No external servers or accounts required.
- **Encryption:** Leveraging iOS/Android native secure storage for sensitive keys.
- **Backup System:**
    - **Full Export:** JSON dump of all logs, settings, and profile data.
    - **Restore Capability:** Seamlessly import data from a previous backup.
    - **Enforcement:** "Required" badge and alerts if a user hasn't backed up in 7 days.

## ⚙️ Customization & Settings
- **Unit Conversion:** Global toggle between **Metric (ml)** and **Imperial (oz)** systems.
- **Notifications:** Configurable reminders to drink water (1h, 2h, 3h intervals).
- **Profile Management:** Set Name and view version info.
- **Onboarding Flow:** 5-step guided setup for new users (Name -> Units -> Goal -> Notifications -> Security).

## 🎨 UI/UX Design
- **Premium Aesthetic:** Glassmorphism, blurred tab bars, and consistent typography (`Manrope`).
- **Dark Mode:** Fully supported, high-contrast dark theme.
- **Haptic Feedback:** Subtle vibrations on interactions for a tactile feel.
- **Adaptive Icons:** Support for modern Android (Themed Icons) and iOS homescreens.
