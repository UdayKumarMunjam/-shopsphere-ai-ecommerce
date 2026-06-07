import { Navigate } from "react-router-dom";

import useAuthStore from "../store/useAuthStore";

import Loader from "./Loader";

function AdminRoute({
  children,
}) {
  const {
    user,
    token,
    loading,
  } = useAuthStore();

  if (loading) {
    return <Loader />;
  }

  if (!token) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  if (user.role !== "admin") {
    return (
      <Navigate
        to="/"
        replace
      />
    );
  }

  return children;
}

export default AdminRoute;