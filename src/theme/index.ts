// ============================================================
// Design System - Theme Configuration
// 8pt Grid System | WCAG Compliant Colors | Dark Mode Support
// ============================================================

export const Colors = {
  light: {
    primary: "#2563EB",
    primaryLight: "#3B82F6",
    primaryDark: "#1D4ED8",
    secondary: "#8B5CF6",
    secondaryLight: "#A78BFA",
    accent: "#F59E0B",
    accentLight: "#FBBF24",

    background: "#FFFFFF",
    surface: "#F8FAFC",
    surfaceElevated: "#FFFFFF",
    card: "#FFFFFF",

    text: "#0F172A",
    textSecondary: "#475569",
    textTertiary: "#94A3B8",
    textInverse: "#FFFFFF",

    border: "#E2E8F0",
    borderLight: "#F1F5F9",
    divider: "#E2E8F0",

    success: "#10B981",
    successLight: "#D1FAE5",
    warning: "#F59E0B",
    warningLight: "#FEF3C7",
    error: "#EF4444",
    errorLight: "#FEE2E2",
    info: "#3B82F6",
    infoLight: "#DBEAFE",

    skeleton: "#E2E8F0",
    skeletonHighlight: "#F1F5F9",

    tabBar: "#FFFFFF",
    tabBarBorder: "#E2E8F0",
    tabBarActive: "#2563EB",
    tabBarInactive: "#94A3B8",

    shadow: "rgba(15, 23, 42, 0.08)",
    overlay: "rgba(15, 23, 42, 0.5)",

    categoryAdventure: "#EF4444",
    categoryFood: "#F59E0B",
    categoryCulture: "#8B5CF6",
    categoryRelaxation: "#10B981",
    categoryNightlife: "#EC4899",
    categoryShopping: "#06B6D4",
  },
  dark: {
    primary: "#3B82F6",
    primaryLight: "#60A5FA",
    primaryDark: "#2563EB",
    secondary: "#A78BFA",
    secondaryLight: "#C4B5FD",
    accent: "#FBBF24",
    accentLight: "#FCD34D",

    background: "#0F172A",
    surface: "#1E293B",
    surfaceElevated: "#334155",
    card: "#1E293B",

    text: "#F8FAFC",
    textSecondary: "#CBD5E1",
    textTertiary: "#64748B",
    textInverse: "#0F172A",

    border: "#334155",
    borderLight: "#1E293B",
    divider: "#334155",

    success: "#34D399",
    successLight: "#064E3B",
    warning: "#FBBF24",
    warningLight: "#78350F",
    error: "#F87171",
    errorLight: "#7F1D1D",
    info: "#60A5FA",
    infoLight: "#1E3A5F",

    skeleton: "#334155",
    skeletonHighlight: "#475569",

    tabBar: "#1E293B",
    tabBarBorder: "#334155",
    tabBarActive: "#3B82F6",
    tabBarInactive: "#64748B",

    shadow: "rgba(0, 0, 0, 0.3)",
    overlay: "rgba(0, 0, 0, 0.7)",

    categoryAdventure: "#F87171",
    categoryFood: "#FBBF24",
    categoryCulture: "#A78BFA",
    categoryRelaxation: "#34D399",
    categoryNightlife: "#F472B6",
    categoryShopping: "#22D3EE",
  },
} as const;

export type ThemeColors = (typeof Colors)["light"] | (typeof Colors)["dark"];

export const Spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 48,
  huge: 64,
} as const;

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  round: 9999,
} as const;

export const Typography = {
  hero: {
    fontSize: 34,
    fontWeight: "800" as const,
    lineHeight: 41,
    letterSpacing: 0.37,
  },
  h1: {
    fontSize: 28,
    fontWeight: "700" as const,
    lineHeight: 34,
    letterSpacing: 0.36,
  },
  h2: {
    fontSize: 22,
    fontWeight: "700" as const,
    lineHeight: 28,
    letterSpacing: 0.35,
  },
  h3: {
    fontSize: 20,
    fontWeight: "600" as const,
    lineHeight: 25,
    letterSpacing: 0.38,
  },
  h4: {
    fontSize: 17,
    fontWeight: "600" as const,
    lineHeight: 22,
    letterSpacing: -0.41,
  },
  body: {
    fontSize: 17,
    fontWeight: "400" as const,
    lineHeight: 22,
    letterSpacing: -0.41,
  },
  bodyMedium: {
    fontSize: 15,
    fontWeight: "400" as const,
    lineHeight: 20,
    letterSpacing: -0.24,
  },
  bodySm: {
    fontSize: 13,
    fontWeight: "400" as const,
    lineHeight: 18,
    letterSpacing: -0.08,
  },
  caption: {
    fontSize: 12,
    fontWeight: "400" as const,
    lineHeight: 16,
    letterSpacing: 0,
  },
  label: {
    fontSize: 13,
    fontWeight: "600" as const,
    lineHeight: 18,
    letterSpacing: -0.08,
  },
  button: {
    fontSize: 17,
    fontWeight: "600" as const,
    lineHeight: 22,
    letterSpacing: -0.41,
  },
  buttonSm: {
    fontSize: 15,
    fontWeight: "600" as const,
    lineHeight: 20,
    letterSpacing: -0.24,
  },
  tabBar: {
    fontSize: 10,
    fontWeight: "500" as const,
    lineHeight: 12,
    letterSpacing: 0,
  },
} as const;

export const Shadows = {
  sm: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  lg: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  xl: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 10,
  },
} as const;

export const Animations = {
  fast: 150,
  normal: 300,
  slow: 500,
  spring: {
    damping: 15,
    stiffness: 150,
    mass: 1,
  },
} as const;
