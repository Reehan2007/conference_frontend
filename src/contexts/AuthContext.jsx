import React, { createContext, useContext, useState, useCallback } from "react";

const AuthContext = createContext(null);

import { loginUser, registerUser as apiRegister } from "../api";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  const [isLoading, setIsLoading] = useState(false);

  const DEMO_USERS = [
    { id: "1", name: "Admin User", email: "admin@conf.io", password: "admin123", role: "admin" },
    { id: "2", name: "James Wilson", email: "user@conf.io", password: "user123", role: "user" },
    { id: "3", name: "Prof. Emily Davis", email: "reviewer@conf.io", password: "reviewer123", role: "reviewer" },
  ];

  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    try {
      // Try demo accounts first
      const demo = DEMO_USERS.find((u) => u.email === email && u.password === password);
      if (demo) {
        const { password: _, ...safeUser } = demo;
        setUser(safeUser);
        localStorage.setItem("user", JSON.stringify(safeUser));
        setIsLoading(false);
        return;
      }
      // Try backend
      const res = await loginUser({ email, password });
      if (!res || res.error || res.message?.toLowerCase().includes("invalid")) {
        throw new Error("Invalid credentials");
      }
      const formattedUser = { ...res, role: res.role ? res.role.toLowerCase() : "user" };
      setUser(formattedUser);
      localStorage.setItem("user", JSON.stringify(formattedUser));
    } catch (err) {
      setIsLoading(false);
      throw err;
    }
    setIsLoading(false);
  }, []);

  const register = useCallback(async (name, email, password, role) => {
    setIsLoading(true);
    try {
      const res = await apiRegister({ name, email, password, role });
      if (!res || res.error) throw new Error(res?.message || "Registration failed");
      const formattedUser = { ...res, role: res.role ? res.role.toLowerCase() : role || "user" };
      setUser(formattedUser);
      localStorage.setItem("user", JSON.stringify(formattedUser));
    } catch (err) {
      setIsLoading(false);
      throw err;
    }
    setIsLoading(false);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("user");
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
