"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface ProfileContextType {
  name: string;
  streak: number;
  isAuthenticated: boolean;
  email: string;
  updateProfile: (name: string, streak: number) => void;
  login: (email: string) => void;
  logout: () => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [name, setName] = useState("Sneha");
  const [streak, setStreak] = useState(12);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("");

  // Load from localStorage on client side mount
  useEffect(() => {
    const savedName = localStorage.getItem("student_name");
    const savedStreak = localStorage.getItem("student_streak");
    const savedEmail = localStorage.getItem("student_email");
    const savedAuth = localStorage.getItem("student_auth");

    if (savedName) setName(savedName);
    if (savedStreak) setStreak(parseInt(savedStreak, 10) || 0);
    if (savedEmail) setEmail(savedEmail);
    if (savedAuth === "true") setIsAuthenticated(true);
  }, []);

  const updateProfile = (newName: string, newStreak: number) => {
    setName(newName);
    setStreak(newStreak);
    localStorage.setItem("student_name", newName);
    localStorage.setItem("student_streak", newStreak.toString());
  };

  const login = (userEmail: string) => {
    setIsAuthenticated(true);
    setEmail(userEmail);
    localStorage.setItem("student_email", userEmail);
    localStorage.setItem("student_auth", "true");
    // Also generate a default name based on the email username if not set yet
    const defaultName = userEmail.split("@")[0];
    const uppercaseName = defaultName.charAt(0).toUpperCase() + defaultName.slice(1);
    setName(uppercaseName);
    localStorage.setItem("student_name", uppercaseName);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setEmail("");
    localStorage.removeItem("student_email");
    localStorage.removeItem("student_auth");
  };

  return (
    <ProfileContext.Provider value={{ name, streak, isAuthenticated, email, updateProfile, login, logout }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error("useProfile must be used within a ProfileProvider");
  }
  return context;
}
