import { useEffect } from "react";

import AppRoutes from "./routes/AppRoutes";

import useAuthStore from "./store/useAuthStore";

function App() {
  const fetchProfile =
    useAuthStore(
      (state) =>
        state.fetchProfile
    );

  useEffect(() => {
    const token =
      localStorage.getItem(
        "token"
      );

    if (token) {
      fetchProfile();
    }
  }, []);

  return <AppRoutes />;
}

export default App;