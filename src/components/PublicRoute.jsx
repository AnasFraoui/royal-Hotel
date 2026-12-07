import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  }

  if (token && user) {
    return <Navigate to={user.role === "admin" ? "/admin" : "/home"} replace />;
  }
  return children;
};

export default PublicRoute;
