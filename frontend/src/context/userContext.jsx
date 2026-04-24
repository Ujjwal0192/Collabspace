import React, { useState, useEffect, useCallback, createContext } from "react";
import axiosInstance from "../utils/axiosinstance";
import { API_PATHS } from "../utils/apiPaths";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const clearUser = useCallback(() => {
    setUser(null);
    localStorage.removeItem("token");
    setLoading(false);
  }, []);

  const updateUser = useCallback((userData) => {
    setUser(userData);
    if (userData?.token) {
      localStorage.setItem("token", userData.token);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (user) return;

    const token = localStorage.getItem("token");
    if (!token) {
      Promise.resolve().then(() => setLoading(false));
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE);
        setUser(response.data);
        setLoading(false);
      } catch {
        clearUser();
      }
    };

    fetchProfile();
  }, [user, clearUser]);

  return (
    <UserContext.Provider value={{ user, loading, clearUser, updateUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
