"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export type MotionPreference = "system" | "full" | "reduced";

interface MotionContextValue {
  motionPref: MotionPreference;
  setMotionPref: (pref: MotionPreference) => void;
  contactOpen: boolean;
  openContact: () => void;
  closeContact: () => void;
}

const MotionContext = createContext<MotionContextValue | null>(null);
const STORAGE_KEY = "dhafin-motion-pref";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [motionPref, setMotionPrefState] = useState<MotionPreference>("system");
  const [systemReduced, setSystemReduced] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "system" || saved === "full" || saved === "reduced") {
        setMotionPrefState(saved);
      }
    } catch {
      // Ignore storage access errors
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setSystemReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setSystemReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const isReduced = motionPref === "reduced" || (motionPref === "system" && systemReduced);

  useEffect(() => {
    document.documentElement.setAttribute("data-motion", isReduced ? "reduced" : "full");
  }, [isReduced]);

  const setMotionPref = useCallback((pref: MotionPreference) => {
    setMotionPrefState(pref);
    try {
      window.localStorage.setItem(STORAGE_KEY, pref);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const openContact = useCallback(() => setContactOpen(true), []);
  const closeContact = useCallback(() => setContactOpen(false), []);

  return (
    <MotionContext.Provider
      value={{
        motionPref,
        setMotionPref,
        contactOpen,
        openContact,
        closeContact,
      }}
    >
      {children}
    </MotionContext.Provider>
  );
}

export function usePortfolioUI() {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    throw new Error("usePortfolioUI must be used within MotionProvider");
  }
  return ctx;
}
