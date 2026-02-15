# Design Audit Findings (v0.1)

This document outlines the design inconsistencies and gaps identified during the v0.1 audit of the Voiding App.

## 1. Global Consistency
- **Spacing**:  
  - Dashboard uses `paddingHorizontal: 16`.
  - Trends uses `paddingHorizontal: 20`.
  - Profile uses `padding: 20`.
  > **Recommendation**: Standardize global screen padding to `20` (or `24` for a more open feel).

- **Colors**:
  - Primary Gold (`#eca713`) is used consistently.
  - Background "Card" colors vary slightly in implementation (`rgba` overlays vs solid theme colors).

- **Shadows**:
  - `ActionCard` has a very strong yellow shadow (`#eebd2b`, opacity 0.3).
  - Other cards use subtle black shadows.
  > **Recommendation**: Reserve colored shadows for "Primary Actions" only.

## 2. Component Analysis

### Headers
- **Dashboard**: Complex row, Avatar Image, "Today" text.
- **Trends**: Simple icon row, "Weekly Trends" centered title.
- **Profile**: Centered Avatar Circle ("ME"), "My Profile" title.
> **Recommendation**: The variance is acceptable as they serve different hierarchies (Dashboard = Personal Daily View, Trends = Data View), but the *Avatar* implementation should be unified (Image vs Initials).

### Cards
- **Hydration Card (Dashboard)**: Uses `LinearGradient` background. Very premium.
- **Standard Cards**: Use flat background with border.
- **Profile Settings**: Apple-style grouped lists.
> **Observation**: The mix creates a hierarchy where "Live Tracking" feels more alive than static settings. This is good design intentionality.

### Typography
- **Titles**: Mix of `Manrope_700Bold` and `Manrope_800ExtraBold`.
- **Badges**: 
  - Profile Privacy Badge: `fontSize: 12`.
  - Trends Goal Badge: `fontSize: 10`.
> **Recommendation**: Create a reusable `Badge` component to standardize size and padding.

## 3. Missing States (Gaps)
- **Empty States**: Trends charts currently show mock data. We need "No Data" states for new users.
- **Loading States**: No skeletons implementation for data fetching simulation.
- **Error States**: Data export/import alerts are native system alerts; custom UI modals would feel more premium.

## 4. Iconography
- Consistent use of `MaterialIcons`.
- Sizing matches generally (20px - 24px).

## 5. Next Steps (Polish Sprint)
1. **Unify Padding**: Update safe area containers.
2. **Standardize Badges**: Create `components/ui/Badge.tsx`.
3. **Empty States**: Add visuals for 0 logs.
4. **Avatar**: Decide on "Initials" vs "Image" global strategy.
