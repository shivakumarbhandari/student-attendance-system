import { useEffect, useState } from "react";
import {
  NavLink,
  useNavigate,
} from "react-router-dom";
import {
  GraduationCap,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function DashboardLayout({
  children,
  portal = "Dashboard",
  subtitle = "Attendance Management",
  navItems = [],
  accent = "#2563eb",
}) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [windowWidth, setWindowWidth] =
    useState(window.innerWidth);
  const [sidebarOpen, setSidebarOpen] =
    useState(false);
  const [loggingOut, setLoggingOut] =
    useState(false);

  const isMobile = windowWidth < 900;

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);

      if (window.innerWidth >= 900) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
      navigate("/login", {
        replace: true,
      });
    }
  };

  const closeSidebar = () => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const styles = {
    layout: {
      minHeight: "100vh",
      display: "flex",
      background: "linear-gradient(180deg, #f8fbff 0%, #f4f7fb 100%)",
      color: "#172033",
      fontFamily:
        "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    },

    sidebar: {
      position: isMobile ? "fixed" : "sticky",
      top: 0,
      left: 0,
      zIndex: 1000,
      width: 270,
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      background:
        "linear-gradient(180deg, #0f172a 0%, #111c35 100%)",
      borderRight:
        "1px solid rgba(255,255,255,0.08)",
      boxShadow: isMobile
        ? "20px 0 60px rgba(15, 23, 42, 0.35)"
        : "16px 0 40px rgba(15, 23, 42, 0.14)",
      boxShadow: isMobile
        ? "20px 0 60px rgba(15, 23, 42, 0.35)"
        : "none",
      transform:
        isMobile && !sidebarOpen
          ? "translateX(-100%)"
          : "translateX(0)",
      transition: "transform 0.25s ease",
      overflowY: "auto",
    },

    sidebarHeader: {
      padding: "25px 21px 21px",
      borderBottom:
        "1px solid rgba(255,255,255,0.08)",
    },

    brandRow: {
      display: "flex",
      alignItems: "center",
      gap: 13,
    },

    logo: {
      width: 47,
      height: 47,
      flexShrink: 0,
      display: "grid",
      placeItems: "center",
      borderRadius: 14,
      background: `linear-gradient(135deg, ${accent}, #4f46e5)`,
      color: "#ffffff",
      boxShadow: `0 12px 25px ${accent}45`,
    },

    portalTitle: {
      margin: 0,
      color: "#ffffff",
      fontSize: 17,
      fontWeight: 800,
      lineHeight: 1.3,
    },

    portalSubtitle: {
      margin: "4px 0 0",
      color: "#94a3b8",
      fontSize: 12,
      lineHeight: 1.4,
    },

    closeButton: {
      display: isMobile ? "grid" : "none",
      placeItems: "center",
      width: 36,
      height: 36,
      marginLeft: "auto",
      border: "none",
      borderRadius: 10,
      background: "rgba(255,255,255,0.08)",
      color: "#ffffff",
      cursor: "pointer",
    },

    userCard: {
      margin: "18px 17px 8px",
      padding: 14,
      display: "flex",
      alignItems: "center",
      gap: 11,
      border:
        "1px solid rgba(255,255,255,0.08)",
      borderRadius: 16,
      background: "linear-gradient(135deg, rgba(255,255,255,0.10), rgba(255,255,255,0.05))",
      boxShadow: "0 16px 32px rgba(2, 6, 23, 0.18)",
    },

    avatar: {
      width: 40,
      height: 40,
      flexShrink: 0,
      display: "grid",
      placeItems: "center",
      borderRadius: 12,
      background: `${accent}30`,
      color: "#ffffff",
      fontSize: 14,
      fontWeight: 800,
      textTransform: "uppercase",
    },

    userName: {
      margin: 0,
      color: "#f8fafc",
      fontSize: 13,
      fontWeight: 750,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    },

    userRole: {
      margin: "3px 0 0",
      color: "#94a3b8",
      fontSize: 11,
      textTransform: "capitalize",
    },

    navigation: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      gap: 5,
      padding: "14px 14px",
    },

    navSectionLabel: {
      margin: "4px 10px 7px",
      color: "#64748b",
      fontSize: 10,
      fontWeight: 800,
      letterSpacing: 1.2,
      textTransform: "uppercase",
    },

    sidebarFooter: {
      padding: 16,
      borderTop:
        "1px solid rgba(255,255,255,0.08)",
    },

    logoutButton: {
      width: "100%",
      minHeight: 45,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 9,
      border:
        "1px solid rgba(248,113,113,0.25)",
      borderRadius: 12,
      background: "rgba(239,68,68,0.1)",
      color: "#fca5a5",
      fontSize: 13,
      fontWeight: 750,
      cursor: loggingOut
        ? "not-allowed"
        : "pointer",
      opacity: loggingOut ? 0.65 : 1,
      transition: "transform 0.2s ease, background 0.2s ease",
    },

    contentArea: {
      width: isMobile
        ? "100%"
        : "calc(100% - 270px)",
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
    },

    header: {
      position: "sticky",
      top: 0,
      zIndex: 100,
      minHeight: 72,
      padding: isMobile
        ? "0 16px"
        : "0 28px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 16,
      background: "linear-gradient(90deg, rgba(255,255,255,0.96) 0%, rgba(248,250,255,0.94) 100%)",
      borderBottom: "1px solid #e2e8f0",
      boxShadow: "0 8px 24px rgba(15, 23, 42, 0.04)",
      backdropFilter: "blur(14px)",
    },

    headerLeft: {
      display: "flex",
      alignItems: "center",
      gap: 13,
      minWidth: 0,
    },

    menuButton: {
      display: isMobile ? "grid" : "none",
      placeItems: "center",
      width: 41,
      height: 41,
      flexShrink: 0,
      border: "1px solid #e2e8f0",
      borderRadius: 11,
      background: "#ffffff",
      color: "#334155",
      cursor: "pointer",
    },

    headerTitle: {
      margin: 0,
      color: "#172033",
      fontSize: isMobile ? 17 : 20,
      fontWeight: 800,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    },

    headerDescription: {
      margin: "3px 0 0",
      color: "#64748b",
      fontSize: 12,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    },

    headerUser: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      flexShrink: 0,
    },

    headerAvatar: {
      width: 39,
      height: 39,
      display: "grid",
      placeItems: "center",
      borderRadius: 12,
      background: `${accent}15`,
      color: accent,
      fontSize: 13,
      fontWeight: 800,
      textTransform: "uppercase",
    },

    headerUserDetails: {
      display:
        windowWidth < 600
          ? "none"
          : "block",
    },

    headerUserName: {
      margin: 0,
      color: "#172033",
      fontSize: 13,
      fontWeight: 750,
    },

    headerUserRole: {
      margin: "2px 0 0",
      color: "#64748b",
      fontSize: 11,
      textTransform: "capitalize",
    },

    main: {
      flex: 1,
      width: "100%",
      maxWidth: 1600,
      margin: "0 auto",
      padding: isMobile
        ? "20px 14px 36px"
        : "24px 28px 42px",
      boxSizing: "border-box",
    },

    overlay: {
      position: "fixed",
      inset: 0,
      zIndex: 900,
      display:
        isMobile && sidebarOpen
          ? "block"
          : "none",
      background: "rgba(15,23,42,0.58)",
      backdropFilter: "blur(2px)",
    },
  };

  const getNavStyle = ({ isActive }) => ({
    minHeight: 45,
    padding: "0 13px",
    display: "flex",
    alignItems: "center",
    gap: 11,
    borderRadius: 12,
    border: isActive
      ? `1px solid ${accent}50`
      : "1px solid transparent",
    background: isActive
      ? `linear-gradient(135deg, ${accent}28, ${accent}12)`
      : "transparent",
    color: isActive
      ? "#ffffff"
      : "#aebbd0",
    textDecoration: "none",
    fontSize: 13,
    fontWeight: isActive ? 750 : 600,
    transition:
      "background 0.2s ease, color 0.2s ease, transform 0.2s ease",
    boxShadow: isActive ? `0 10px 20px ${accent}20` : "none",
  });

  const getInitials = () => {
    const name =
      user?.name ||
      user?.username ||
      user?.role ||
      "User";

    return name
      .split(" ")
      .slice(0, 2)
      .map((part) => part.charAt(0))
      .join("");
  };

  return (
    <div style={styles.layout}>
      <div
        style={styles.overlay}
        onClick={() => setSidebarOpen(false)}
      />

      <aside style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <div style={styles.brandRow}>
            <div style={styles.logo}>
              <GraduationCap size={24} />
            </div>

            <div style={{ minWidth: 0 }}>
              <h2 style={styles.portalTitle}>
                {portal}
              </h2>

              <p style={styles.portalSubtitle}>
                {subtitle}
              </p>
            </div>

            <button
              type="button"
              style={styles.closeButton}
              onClick={() => setSidebarOpen(false)}
            >
              <X size={19} />
            </button>
          </div>
        </div>

        <div style={styles.userCard}>
          <div style={styles.avatar}>
            {getInitials()}
          </div>

          <div style={{ minWidth: 0 }}>
            <p style={styles.userName}>
              {user?.name ||
                user?.username ||
                "User"}
            </p>

            <p style={styles.userRole}>
              {user?.role || "Account"}
            </p>
          </div>
        </div>

        <nav style={styles.navigation}>
          <p style={styles.navSectionLabel}>
            Navigation
          </p>

          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                style={getNavStyle}
                onClick={closeSidebar}
              >
                {Icon && <Icon size={18} />}

                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div style={styles.sidebarFooter}>
          <button
            type="button"
            style={styles.logoutButton}
            onClick={handleLogout}
            disabled={loggingOut}
          >
            <LogOut size={17} />

            {loggingOut
              ? "Logging out..."
              : "Logout"}
          </button>
        </div>
      </aside>

      <div style={styles.contentArea}>
        <header style={styles.header}>
          <div style={styles.headerLeft}>
            <button
              type="button"
              style={styles.menuButton}
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>

            <div style={{ minWidth: 0 }}>
              <h1 style={styles.headerTitle}>
                {portal}
              </h1>

              <p style={styles.headerDescription}>
                {subtitle}
              </p>
            </div>
          </div>

          <div style={styles.headerUser}>
            <div style={styles.headerUserDetails}>
              <p style={styles.headerUserName}>
                {user?.name ||
                  user?.username ||
                  "User"}
              </p>

              <p style={styles.headerUserRole}>
                {user?.role || "Account"}
              </p>
            </div>

            <div style={styles.headerAvatar}>
              {getInitials()}
            </div>
          </div>
        </header>

        <main style={styles.main}>
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;