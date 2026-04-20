import { createContext, useEffect, useState } from "react";
import api from "../api/client";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("parking_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("parking_token");
    if (!token) {
      setLoading(false);
      return;
    }

    api
      .get("/auth/me")
      .then((response) => {
        setUser(response.data.data);
        localStorage.setItem("parking_user", JSON.stringify(response.data.data));
      })
      .catch(() => {
        localStorage.removeItem("parking_token");
        localStorage.removeItem("parking_user");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    const payload = response.data.data;
    localStorage.setItem("parking_token", payload.token);
    localStorage.setItem("parking_user", JSON.stringify(payload.user));
    setUser(payload.user);
    return payload.user;
  };

  const register = async (payload) => {
    const response = await api.post("/auth/register", payload);
    const data = response.data.data;
    localStorage.setItem("parking_token", data.token);
    localStorage.setItem("parking_user", JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem("parking_token");
    localStorage.removeItem("parking_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
