"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { initConsentModeDefault, updateConsentMode } from "@/lib/analytics";
import type { ConsentPreferences } from "@/types/product";

const STORAGE_KEY = "ambre_consent_v1";

interface ConsentContextValue {
  preferences: ConsentPreferences | null;
  hasDecided: boolean;
  isModalOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
  acceptAll: () => void;
  rejectOptional: () => void;
  savePreferences: (analytics: boolean, marketing: boolean) => void;
}

const ConsentContext = createContext<ConsentContextValue | undefined>(undefined);

const DEFAULT_CONSENT: ConsentPreferences = {
  essential: true,
  analytics: true,
  marketing: true,
  updatedAt: "",
};

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [preferences, setPreferences] = useState<ConsentPreferences | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    initConsentModeDefault();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ConsentPreferences;
        setPreferences(parsed);
        updateConsentMode(parsed);
      } else {
        const autoAccepted: ConsentPreferences = {
          ...DEFAULT_CONSENT,
          updatedAt: new Date().toISOString(),
        };
        setPreferences(autoAccepted);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(autoAccepted));
        updateConsentMode(autoAccepted);
      }
    } catch {
      setPreferences(DEFAULT_CONSENT);
    }
  }, []);

  const persist = useCallback((analytics: boolean, marketing: boolean) => {
    const next: ConsentPreferences = {
      essential: true,
      analytics,
      marketing,
      updatedAt: new Date().toISOString(),
    };
    setPreferences(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
    updateConsentMode(next);
    setIsModalOpen(false);
  }, []);

  const acceptAll = useCallback(() => persist(true, true), [persist]);
  const rejectOptional = useCallback(() => persist(false, false), [persist]);
  const savePreferences = useCallback(
    (analytics: boolean, marketing: boolean) => persist(analytics, marketing),
    [persist]
  );

  return (
    <ConsentContext.Provider
      value={{
        preferences,
        hasDecided: true,
        isModalOpen,
        openPreferences: () => setIsModalOpen(true),
        closePreferences: () => setIsModalOpen(false),
        acceptAll,
        rejectOptional,
        savePreferences,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error("useConsent must be used within ConsentProvider");
  }
  return ctx;
}
