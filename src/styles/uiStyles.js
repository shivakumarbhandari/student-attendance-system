export const colors = {
  primary: "#2563eb",
  primarySoft: "#eff6ff",
  secondary: "#4f46e5",
  text: "#0f172a",
  muted: "#64748b",
  border: "#e2e8f0",
  surface: "#ffffff",
  success: "#15803d",
  successSoft: "#ecfdf3",
  danger: "#dc2626",
  dangerSoft: "#fef2f2",
  warning: "#b45309",
  warningSoft: "#fffbeb",
  info: "#0f766e",
  infoSoft: "#f0fdfa",
};

export const shadows = {
  card: "0 18px 40px rgba(15, 23, 42, 0.08)",
  elevated: "0 24px 60px rgba(15, 23, 42, 0.12)",
  soft: "0 10px 24px rgba(15, 23, 42, 0.05)",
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

export const pageShell = {
  display: "flex",
  flexDirection: "column",
  gap: 20,
};

export const pageHeaderCard = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 16,
  background: "linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(79, 70, 229, 0.08))",
  border: "1px solid rgba(37, 99, 235, 0.14)",
  borderRadius: 24,
  padding: "24px 24px",
  boxShadow: shadows.card,
};

export const sectionCard = {
  background: "rgba(255, 255, 255, 0.95)",
  border: `1px solid ${colors.border}`,
  borderRadius: radius.lg,
  boxShadow: shadows.card,
  padding: 24,
};

export const subtleCard = {
  background: "linear-gradient(135deg, #ffffff 0%, #f8fbff 100%)",
  border: `1px solid ${colors.border}`,
  borderRadius: radius.md,
  boxShadow: shadows.soft,
  padding: 18,
};

export const heroCard = {
  ...sectionCard,
  background: "linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(79, 70, 229, 0.06))",
  border: "1px solid rgba(37, 99, 235, 0.14)",
  padding: "24px 24px",
};

export const statCard = {
  background: "linear-gradient(135deg, #ffffff 0%, #f8fbff 100%)",
  border: `1px solid ${colors.border}`,
  borderRadius: 18,
  padding: "20px 18px",
  boxShadow: "0 12px 28px rgba(15, 23, 42, 0.06)",
  minHeight: 118,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
};

export const filterRow = {
  display: "flex",
  flexWrap: "wrap",
  gap: 12,
  alignItems: "center",
  marginBottom: 18,
};

export const inputBase = {
  width: "100%",
  minHeight: 46,
  padding: "0 12px",
  borderRadius: 12,
  border: `1px solid #d7e2ef`,
  background: colors.surface,
  color: colors.text,
  fontSize: 14,
  outline: "none",
  boxSizing: "border-box",
};

export const selectBase = {
  ...inputBase,
  appearance: "none",
  paddingRight: 36,
};

export const textareaBase = {
  ...inputBase,
  minHeight: 96,
  padding: "12px",
  resize: "vertical",
};

export const buttonPrimary = {
  minHeight: 46,
  border: "none",
  borderRadius: 12,
  background: "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)",
  color: "#ffffff",
  fontSize: 14,
  fontWeight: 700,
  padding: "0 16px",
  cursor: "pointer",
  boxShadow: "0 12px 24px rgba(37, 99, 235, 0.22)",
  transition: "transform 180ms ease, box-shadow 180ms ease",
};

export const buttonGhost = {
  minHeight: 46,
  border: `1px solid ${colors.border}`,
  borderRadius: 12,
  background: colors.surface,
  color: colors.text,
  fontSize: 14,
  fontWeight: 700,
  padding: "0 16px",
  cursor: "pointer",
  transition: "transform 180ms ease, border-color 180ms ease",
};

export const buttonSecondary = {
  minHeight: 46,
  border: `1px solid ${colors.border}`,
  borderRadius: 12,
  background: colors.surface,
  color: colors.text,
  fontSize: 14,
  fontWeight: 700,
  padding: "0 16px",
  cursor: "pointer",
};

export const buttonDanger = {
  ...buttonSecondary,
  borderColor: "#fecaca",
  color: colors.danger,
};

export const messageError = {
  padding: "12px 14px",
  borderRadius: 12,
  background: colors.dangerSoft,
  border: "1px solid #fecaca",
  color: colors.danger,
  fontSize: 14,
  lineHeight: 1.5,
};

export const messageSuccess = {
  padding: "12px 14px",
  borderRadius: 12,
  background: colors.successSoft,
  border: "1px solid #a7f3d0",
  color: colors.success,
  fontSize: 14,
  lineHeight: 1.5,
};

export const messageInfo = {
  padding: "12px 14px",
  borderRadius: 12,
  background: colors.primarySoft,
  border: "1px solid #bfdbfe",
  color: colors.primary,
  fontSize: 14,
  lineHeight: 1.5,
};

export const tableWrap = {
  overflowX: "auto",
  borderRadius: radius.lg,
  border: `1px solid ${colors.border}`,
  background: colors.surface,
  boxShadow: shadows.soft,
};

export const tableBase = {
  width: "100%",
  minWidth: 640,
  borderCollapse: "collapse",
  fontSize: 14,
};

export const statusBadge = (status) => {
  const normalized = String(status || "")
    .trim()
    .toLowerCase();

  if (normalized === "present") {
    return {
      display: "inline-flex",
      padding: "6px 10px",
      borderRadius: 999,
      background: colors.successSoft,
      color: colors.success,
      fontWeight: 700,
      fontSize: 12,
    };
  }

  if (normalized === "late") {
    return {
      display: "inline-flex",
      padding: "6px 10px",
      borderRadius: 999,
      background: colors.warningSoft,
      color: colors.warning,
      fontWeight: 700,
      fontSize: 12,
    };
  }

  if (normalized === "leave") {
    return {
      display: "inline-flex",
      padding: "6px 10px",
      borderRadius: 999,
      background: colors.infoSoft,
      color: colors.info,
      fontWeight: 700,
      fontSize: 12,
    };
  }

  return {
    display: "inline-flex",
    padding: "6px 10px",
    borderRadius: 999,
    background: colors.dangerSoft,
    color: colors.danger,
    fontWeight: 700,
    fontSize: 12,
  };
};
