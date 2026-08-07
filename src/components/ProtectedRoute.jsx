import { useEffect, useState } from "react";
import { LoaderCircle, ShieldAlert } from "lucide-react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({
  children,
  allowedRoles = [],
}) {
  const { user, authLoading } = useAuth();
  const [redirectTarget, setRedirectTarget] = useState(null);

  useEffect(() => {
    if (authLoading) {
      return undefined;
    }

    if (!user) {
      const timer = window.setTimeout(() => setRedirectTarget("/login"), 350);
      return () => window.clearTimeout(timer);
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
      const timer = window.setTimeout(() => setRedirectTarget("/unauthorized"), 350);
      return () => window.clearTimeout(timer);
    }

    return undefined;
  }, [authLoading, user, allowedRoles]);

  if (authLoading) {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "linear-gradient(180deg, #f8fbff 0%, #f4f7fb 100%)" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: 24, borderRadius: 20, background: "rgba(255,255,255,0.92)", boxShadow: "0 24px 60px rgba(15, 23, 42, 0.10)", border: "1px solid #e2e8f0" }}>
          <LoaderCircle size={24} style={{ animation: "spin 1s linear infinite", color: "#2563eb" }} />
          <div style={{ fontSize: 14, fontWeight: 700, color: "#334155" }}>Checking your session...</div>
        </div>
      </div>
    );
  }

  if (redirectTarget) {
    return <Navigate to={redirectTarget} replace />;
  }

  if (!user) {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "linear-gradient(180deg, #f8fbff 0%, #f4f7fb 100%)" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: 24, borderRadius: 20, background: "rgba(255,255,255,0.92)", boxShadow: "0 24px 60px rgba(15, 23, 42, 0.10)", border: "1px solid #e2e8f0", textAlign: "center", maxWidth: 360 }}>
          <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, borderRadius: 16, background: "linear-gradient(135deg, #2563eb, #4f46e5)", color: "#fff" }}>
            <ShieldAlert size={22} />
          </div>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#0f172a" }}>Redirecting you to login...</div>
          <div style={{ fontSize: 13, fontWeight: 500, color: "#64748b" }}>You’ll be taken to the sign-in screen shortly.</div>
        </div>
      </div>
    );
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "linear-gradient(180deg, #f8fbff 0%, #f4f7fb 100%)" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: 24, borderRadius: 20, background: "rgba(255,255,255,0.92)", boxShadow: "0 24px 60px rgba(15, 23, 42, 0.10)", border: "1px solid #e2e8f0", textAlign: "center", maxWidth: 360 }}>
          <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, borderRadius: 16, background: "linear-gradient(135deg, #f59e0b, #ef4444)", color: "#fff" }}>
            <ShieldAlert size={22} />
          </div>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#0f172a" }}>Checking access...</div>
          <div style={{ fontSize: 13, fontWeight: 500, color: "#64748b" }}>You’re being redirected to the access denied page.</div>
        </div>
      </div>
    );
  }

  return children;
}

export default ProtectedRoute;