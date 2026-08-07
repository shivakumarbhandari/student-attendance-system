import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [role, setRole] = useState("admin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] =
    useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] =
    useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const cleanUsername = username.trim();

    if (!cleanUsername || !password) {
      setError(
        "Please enter your username and password."
      );
      return;
    }

    setError("");
    setLoading(true);

    try {
      const user = await login({
        username: cleanUsername,
        password,
        role,
      });

      if (user.role === "admin") {
        navigate("/admin/dashboard", {
          replace: true,
        });
      } else if (user.role === "teacher") {
        navigate("/teacher/dashboard", {
          replace: true,
        });
      } else if (user.role === "student") {
        navigate("/student/dashboard", {
          replace: true,
        });
      } else {
        setError(
          "Your account role is not supported."
        );
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Login failed. Check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    page: {
      minHeight: "100vh",
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      boxSizing: "border-box",
      fontFamily:
        "Inter, Arial, Helvetica, sans-serif",
      background:
        "linear-gradient(135deg, #eff6ff 0%, #eef2ff 45%, #f8fafc 100%)",
      position: "relative",
      overflow: "hidden",
    },

    decorationOne: {
      position: "absolute",
      width: "320px",
      height: "320px",
      borderRadius: "50%",
      background:
        "rgba(37, 99, 235, 0.12)",
      top: "-120px",
      right: "-80px",
      filter: "blur(2px)",
    },

    decorationTwo: {
      position: "absolute",
      width: "280px",
      height: "280px",
      borderRadius: "50%",
      background:
        "rgba(79, 70, 229, 0.1)",
      bottom: "-120px",
      left: "-70px",
      filter: "blur(2px)",
    },

    card: {
      width: "100%",
      maxWidth: "440px",
      padding: "38px",
      borderRadius: "24px",
      background: "rgba(255, 255, 255, 0.96)",
      boxShadow:
        "0 30px 80px rgba(30, 64, 175, 0.14), 0 8px 24px rgba(15, 23, 42, 0.08)",
      border: "1px solid rgba(255, 255, 255, 0.8)",
      position: "relative",
      zIndex: 1,
      boxSizing: "border-box",
    },

    brandContainer: {
      display: "flex",
      alignItems: "center",
      gap: "14px",
      marginBottom: "32px",
    },

    logo: {
      width: "54px",
      height: "54px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "16px",
      background:
        "linear-gradient(135deg, #2563eb, #4f46e5)",
      color: "#ffffff",
      fontSize: "19px",
      fontWeight: "800",
      letterSpacing: "0.5px",
      boxShadow:
        "0 12px 24px rgba(37, 99, 235, 0.25)",
      flexShrink: 0,
    },

    brandTitle: {
      margin: 0,
      color: "#172033",
      fontSize: "18px",
      fontWeight: "800",
    },

    brandSubtitle: {
      margin: "4px 0 0",
      color: "#7c879b",
      fontSize: "13px",
    },

    welcomeText: {
      margin: "0 0 7px",
      color: "#2563eb",
      fontSize: "13px",
      fontWeight: "700",
      letterSpacing: "1px",
      textTransform: "uppercase",
    },

    heading: {
      margin: 0,
      color: "#111827",
      fontSize: "30px",
      lineHeight: "1.25",
      fontWeight: "800",
    },

    description: {
      margin: "10px 0 26px",
      color: "#6b7280",
      fontSize: "14px",
      lineHeight: "1.6",
    },

    error: {
      marginBottom: "18px",
      padding: "12px 14px",
      borderRadius: "10px",
      background: "#fff1f2",
      border: "1px solid #fecaca",
      color: "#b42318",
      fontSize: "14px",
      lineHeight: "1.5",
    },

    formGroup: {
      marginBottom: "19px",
    },

    roleGroup: {
      marginBottom: "22px",
    },

    roleOptions: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "8px",
      padding: "5px",
      borderRadius: "14px",
      background: "#f1f5f9",
      border: "1px solid #e2e8f0",
    },

    roleOption: {
      height: "42px",
      border: "none",
      borderRadius: "10px",
      background: "transparent",
      color: "#64748b",
      fontSize: "13px",
      fontWeight: "800",
      cursor: loading ? "not-allowed" : "pointer",
      transition:
        "background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease",
    },

    activeRoleOption: {
      background: "#ffffff",
      color: "#2563eb",
      boxShadow: "0 8px 18px rgba(15, 23, 42, 0.08)",
    },

    label: {
      display: "block",
      marginBottom: "8px",
      color: "#374151",
      fontSize: "14px",
      fontWeight: "700",
    },

    inputWrapper: {
      position: "relative",
      display: "flex",
      alignItems: "center",
    },

    icon: {
      position: "absolute",
      left: "14px",
      color: "#64748b",
      fontSize: "16px",
      zIndex: 1,
      pointerEvents: "none",
    },

    input: {
      width: "100%",
      height: "50px",
      padding: "0 48px 0 43px",
      borderRadius: "12px",
      border: "1px solid #d8dfeb",
      outline: "none",
      background: "#ffffff",
      color: "#172033",
      fontSize: "14px",
      boxSizing: "border-box",
      transition:
        "border-color 0.2s ease, box-shadow 0.2s ease",
    },

    focusedInput: {
      borderColor: "#2563eb",
      boxShadow:
        "0 0 0 4px rgba(37, 99, 235, 0.11)",
    },

    passwordButton: {
      position: "absolute",
      right: "11px",
      padding: "7px 8px",
      border: "none",
      borderRadius: "7px",
      background: "transparent",
      color: "#2563eb",
      fontSize: "12px",
      fontWeight: "700",
      cursor: loading ? "not-allowed" : "pointer",
    },

    submitButton: {
      width: "100%",
      height: "52px",
      marginTop: "4px",
      border: "none",
      borderRadius: "12px",
      background: loading
        ? "#93a4c2"
        : "linear-gradient(135deg, #2563eb, #4f46e5)",
      color: "#ffffff",
      fontSize: "15px",
      fontWeight: "800",
      cursor: loading ? "not-allowed" : "pointer",
      boxShadow: loading
        ? "none"
        : "0 13px 26px rgba(37, 99, 235, 0.25)",
      transition:
        "transform 0.2s ease, box-shadow 0.2s ease",
    },

    footer: {
      margin: "25px 0 0",
      color: "#8a94a6",
      fontSize: "12px",
      textAlign: "center",
    },
  };

  return (
    <main style={styles.page}>
      <div style={styles.decorationOne} />
      <div style={styles.decorationTwo} />

      <form
        style={styles.card}
        onSubmit={handleSubmit}
      >
        <div style={styles.brandContainer}>
          <div style={styles.logo}>SA</div>

          <div>
            <h2 style={styles.brandTitle}>
              Student Attendance
            </h2>

            <p style={styles.brandSubtitle}>
              Management System
            </p>
          </div>
        </div>

        <p style={styles.welcomeText}>
          Welcome back
        </p>

        <h1 style={styles.heading}>
          Sign in to your account
        </h1>

        <p style={styles.description}>
          Enter your login details to access your
          dashboard.
        </p>

        {error && (
          <div style={styles.error}>{error}</div>
        )}

        <div style={styles.roleGroup}>
          <label style={styles.label}>
            Select role
          </label>

          <div style={styles.roleOptions}>
            {["admin", "teacher", "student"].map(
              (roleOption) => (
                <button
                  key={roleOption}
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    setRole(roleOption);
                    setError("");
                  }}
                  style={{
                    ...styles.roleOption,
                    ...(role === roleOption
                      ? styles.activeRoleOption
                      : {}),
                  }}
                >
                  {roleOption.charAt(0).toUpperCase() +
                    roleOption.slice(1)}
                </button>
              )
            )}
          </div>
        </div>

        <div style={styles.formGroup}>
          <label
            htmlFor="username"
            style={styles.label}
          >
            Username
          </label>

          <div style={styles.inputWrapper}>
            <span style={styles.icon}>👤</span>

            <input
              id="username"
              type="text"
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                setError("");
              }}
              onFocus={() =>
                setFocusedField("username")
              }
              onBlur={() => setFocusedField("")}
              placeholder="Enter your username"
              autoComplete="username"
              disabled={loading}
              style={{
                ...styles.input,
                ...(focusedField === "username"
                  ? styles.focusedInput
                  : {}),
              }}
              required
            />
          </div>
        </div>

        <div style={styles.formGroup}>
          <label
            htmlFor="password"
            style={styles.label}
          >
            Password
          </label>

          <div style={styles.inputWrapper}>
            <span style={styles.icon}>🔒</span>

            <input
              id="password"
              type={
                showPassword ? "text" : "password"
              }
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError("");
              }}
              onFocus={() =>
                setFocusedField("password")
              }
              onBlur={() => setFocusedField("")}
              placeholder="Enter your password"
              autoComplete="current-password"
              disabled={loading}
              style={{
                ...styles.input,
                ...(focusedField === "password"
                  ? styles.focusedInput
                  : {}),
              }}
              required
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  (previous) => !previous
                )
              }
              disabled={loading}
              style={styles.passwordButton}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          style={styles.submitButton}
        >
          {loading
            ? "Signing in..."
            : "Sign In"}
        </button>

        <p style={styles.footer}>
          Secure attendance management portal
        </p>
      </form>
    </main>
  );
}

export default Login;
