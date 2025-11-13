import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Check auth on page load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get("http://localhost:9000/api/auth/me", {
          withCredentials: true,
        });
        setUser(res.data.user);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  // 🧩 Sign in
  const login = async (identifier, password) => {
    try {
      const res = await axios.post(
        "http://localhost:9000/api/auth/signin",
        { identifier, password },
        { withCredentials: true }
      );
      setUser(res.data.user);
      return res.data;
    } catch (err) {
      throw err.response?.data || { error: "Login failed" };
    }
  };

  // 🧩 Sign up
  const signup = async (formData) => {
    try {
      const res = await axios.post(
        "http://localhost:9000/api/auth/signup",
        formData,
        { withCredentials: true }
      );
      setUser(res.data.user);
      return res.data;
    } catch (err) {
      throw err.response?.data || { error: "Signup failed" };
    }
  };

  // 🚪 Sign out
  const logout = async () => {
    try {
      await axios.post(
        "http://localhost:9000/api/auth/signout",
        {},
        { withCredentials: true }
      );
      setUser(null);
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
