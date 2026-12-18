import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { isAdmin as checkAdmin } from "../lib/activityLog";
import LoadingScreen from "./LoadingScreen";

export default function AdminRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingScreen label="Checking admin access..." />;
  }

  if (!user) return <Navigate to="/auth" replace />;
  if (!checkAdmin(user)) return <Navigate to="/dashboard" replace />;

  return children;
}
