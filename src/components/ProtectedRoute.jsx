import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../services/storageService";

function ProtectedRoute({ children, allowedRole }) {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    return <Navigate to="/" />;
  }

  if (currentUser.role !== allowedRole) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;