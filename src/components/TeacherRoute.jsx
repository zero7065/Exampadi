// TeacherRoute — admin or role === "teacher".
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getUserProfile } from "../lib/userProfile";
import { isTeacherRole } from "../lib/roles";
import LoadingScreen from "./LoadingScreen";

export default function TeacherRoute({ children }) {
  const { user, loading } = useAuth();
  // undefined = still checking, null = no profile
  const [profile, setProfile] = useState(undefined);

  useEffect(() => {
    if (!user) return;
    let live = true;
    getUserProfile(user.uid)
      .then((p) => { if (live) setProfile(p || null); })
      .catch(() => { if (live) setProfile(null); });
    return () => { live = false; };
  }, [user]);

  const checking = loading || (!!user && profile === undefined);

  if (checking) {
    return <LoadingScreen />;
  }

  if (!user) return <Navigate to="/auth" replace />;
  if (!isTeacherRole(profile, user)) return <Navigate to="/dashboard" replace />;

  return children;
}
