import React, { createContext, useContext, useState, useEffect } from "react";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(null);

  // ✅ Load user safely on app start
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("Users");

      if (storedUser && storedUser !== "undefined") {
        setAuthUser(JSON.parse(storedUser));
      } else {
        setAuthUser(null);
      }
    } catch (error) {
      console.error("Invalid JSON in localStorage, clearing it");
      localStorage.removeItem("Users");
      setAuthUser(null);
    }
  }, []);

  // ✅ Keep localStorage in sync
  useEffect(() => {
    if (authUser) {
      localStorage.setItem("Users", JSON.stringify(authUser));
    } else {
      localStorage.removeItem("Users");
    }
  }, [authUser]);

  return (
    <AuthContext.Provider value={{ authUser, setAuthUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
