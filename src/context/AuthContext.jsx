import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { LoaderCircle } from "lucide-react";
import API from "../services/api";

const AuthContext = createContext(null);

/**
 * Extracts the user object from different common API response formats.
 *
 * Supported formats:
 * { user: {...} }
 * { data: { user: {...} } }
 * { data: {...} }
 * {...}
 */
const extractUser = (responseData) => {
  if (!responseData) {
    return null;
  }

  if (responseData.user) {
    return responseData.user;
  }

  if (responseData.data?.user) {
    return responseData.data.user;
  }

  if (responseData.data) {
    return responseData.data;
  }

  return responseData;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  /**
   * Check the HTTP-only authentication cookie
   * and restore the logged-in user.
   */
  const restoreSession = useCallback(async () => {
    setAuthLoading(true);
    setAuthError("");

    try {
      const response = await API.get("/auth/me");

      const restoredUser = extractUser(response.data);

      if (!restoredUser?._id && !restoredUser?.id) {
        throw new Error(
          "The server did not return valid user information."
        );
      }

      setUser(restoredUser);

      return restoredUser;
    } catch (error) {
      setUser(null);

      // A 401 response normally means the user is not logged in.
      if (error.response?.status !== 401) {
        setAuthError(
          error.response?.data?.message ||
            error.message ||
            "Unable to check the login session."
        );
      }

      return null;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  /**
   * Restore the login session when the application starts.
   */
  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  /**
   * Log in through the backend.
   *
   * credentials example:
   * {
   *   username: "admin",
   *   password: "password"
   * }
   */
  const login = useCallback(async (credentials) => {
    // Do not set authLoading here: it unmounts the login page
    // and its error message would be lost.
    setAuthError("");

    try {
      const response = await API.post(
        "/auth/login",
        credentials
      );

      const loggedInUser = extractUser(response.data);

      if (!loggedInUser?._id && !loggedInUser?.id) {
        throw new Error(
          "Login succeeded, but the server did not return user information."
        );
      }

      setUser(loggedInUser);

      return loggedInUser;
    } catch (error) {
      setUser(null);

      const message =
        error.response?.data?.message ||
        error.message ||
        "Login failed. Check your credentials.";

      setAuthError(message);

      throw error;
    }
  }, []);

  /**
   * Log out and clear the HTTP-only authentication cookie.
   */
  const logout = useCallback(async () => {
    setAuthLoading(true);
    setAuthError("");

    try {
      await API.post("/auth/logout");
    } catch (error) {
      console.error(
        error.response?.data?.message ||
          error.message ||
          "Logout request failed."
      );
    } finally {
      // Clear the frontend user even when the backend request fails.
      setUser(null);
      setAuthLoading(false);
    }
  }, []);

  /**
   * Clear an authentication error manually.
   */
  const clearAuthError = useCallback(() => {
    setAuthError("");
  }, []);

  /**
   * Convenient authentication value.
   */
  const isAuthenticated = Boolean(user);

  const value = useMemo(
    () => ({
      user,
      setUser,
      isAuthenticated,
      authLoading,
      authError,
      login,
      logout,
      restoreSession,
      clearAuthError,
    }),
    [
      user,
      isAuthenticated,
      authLoading,
      authError,
      login,
      logout,
      restoreSession,
      clearAuthError,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {authLoading ? (
        <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "linear-gradient(180deg, #f8fbff 0%, #f4f7fb 100%)", color: "#2563eb" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: 24, borderRadius: 20, background: "rgba(255,255,255,0.9)", boxShadow: "0 24px 60px rgba(15, 23, 42, 0.10)", border: "1px solid #e2e8f0" }}>
            <LoaderCircle size={24} style={{ animation: "spin 1s linear infinite" }} />
            <div style={{ fontSize: 14, fontWeight: 700, color: "#334155" }}>Preparing your workspace...</div>
          </div>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
}

/**
 * Use authentication information inside components.
 */
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside an AuthProvider."
    );
  }

  return context;
}

export default AuthContext;