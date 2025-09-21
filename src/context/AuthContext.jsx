import { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import React from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState("light");
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedTheme = localStorage.getItem("theme");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedTheme) {
      setTheme(storedTheme);
      document.documentElement.classList.toggle("dark", storedTheme === "dark");
    }

    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      localStorage.removeItem("user");
      localStorage.removeItem("token");

      // const response = await authLogin({
      //   data: credentials,
      //   setIsLoading: setLoading,
      // });

      // if (response) {
      //   const token = response?.accessToken;
      //   const userData = response?.data;

      //   setUser(userData);
      //   localStorage.setItem("token", token);
      //   localStorage.setItem("user", JSON.stringify(userData));

      //   if (token) {
      //     navigate("/dashboard");
      //   }
      // }
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.clear();
    navigate("/");
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const isAuthenticated = !!user || !!localStorage.getItem("token");

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
        isAuthenticated: true,
        theme,
        toggleTheme,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
