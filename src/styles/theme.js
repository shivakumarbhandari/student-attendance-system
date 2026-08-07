export const colors = {
  primary: "#2563eb",
  primaryDark: "#1d4ed8",
  secondary: "#4f46e5",
  background: "#f4f7fb",
  surface: "#ffffff",
  surfaceSoft: "#f8fafc",
  border: "#e2e8f0",
  text: "#172033",
  muted: "#64748b",
  subtle: "#94a3b8",
  success: "#15803d",
  successSoft: "#f0fdf4",
  danger: "#dc2626",
  dangerSoft: "#fef2f2",
  warning: "#b45309",
  warningSoft: "#fffbeb",
  infoSoft: "#eff6ff",
  sidebar: "#0f172a",
  sidebarSoft: "#1e293b",
};

export const shadows = {
  card: "0 12px 30px rgba(15, 23, 42, 0.07)",
  floating: "0 24px 60px rgba(15, 23, 42, 0.16)",
  button: "0 10px 22px rgba(37, 99, 235, 0.22)",
  soft: "0 8px 20px rgba(15, 23, 42, 0.06)",
};

export const typography = {
  fontFamily:
    "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  heading: "800 1.15rem/1.2",
  body: "500 0.95rem/1.6",
  caption: "500 0.8rem/1.45",
};

export const spacing = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
};

export const motion = {
  fast: "180ms ease",
  base: "220ms ease",
  slow: "320ms ease",
};

export const inputStyle = {
  width: "100%",
  minHeight: 46,
  padding: "0 13px",
  border: `1px solid ${colors.border}`,
  borderRadius: 11,
  background: colors.surface,
  color: colors.text,
  outline: "none",
  fontSize: 14,
  boxSizing: "border-box",
};

export const cardStyle = {
  background: colors.surface,
  border: `1px solid ${colors.border}`,
  borderRadius: radius.lg,
  boxShadow: shadows.card,
};

export const surfaceCardStyle = {
  background: colors.surface,
  border: `1px solid ${colors.border}`,
  borderRadius: radius.lg,
  boxShadow: shadows.soft,
};

export const pageShellStyle = {
  minHeight: "100vh",
  background: `linear-gradient(180deg, ${colors.background} 0%, ${colors.surfaceSoft} 100%)`,
  color: colors.text,
};