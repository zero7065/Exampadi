import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useOnboarding } from "../hooks/useOnboarding";
import { isAdmin } from "../lib/activityLog";
import LoadingScreen from "./LoadingScreen";

export default function ProtectedRoute({ children }) {
  const { user, loading: authLoading } = useAuth();
  const { onboarded, loading: onboardingLoading } = useOnboarding();

  if (authLoading || onboardingLoading) {
    return <LoadingScreen />;
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (isAdmin(user)) {
    return children || <Outlet />;
  }

  if (onboarded === false) {
    return <Navigate to="/onboarding" replace />;
  }

  return children || <Outlet />;
}