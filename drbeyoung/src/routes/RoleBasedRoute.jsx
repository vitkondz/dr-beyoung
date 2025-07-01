import { Navigate } from "react-router-dom";

export default function RoleBasedRoute({ allowedRoles, children }) {
  const user = localStorage.getItem("user");
  const userRole = user ? JSON.parse(user).role : null;
  
  if (!allowedRoles.includes(userRole)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
