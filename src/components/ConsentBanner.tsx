"use client";

import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useConsent } from "@/context/ConsentContext";

export function ConsentBanner() {
  const {
    preferences,
    isModalOpen,
    closePreferences,
    rejectOptional,
    savePreferences,
  } = useConsent();

  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(true);

  useEffect(() => {
    if (preferences) {
      setAnalytics(preferences.analytics);
      setMarketing(preferences.marketing);
    }
  }, [preferences]);

  if (!isModalOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consent-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-page-margin"
    >
          <div
            className="fixed inset-0 bg-dark-surface/50"
            onClick={closePreferences}
          />
          <div className="relative z-10 w-full max-w-lg bg-light-surface border border-light-outline p-gutter-lg sm:p-gutter-xl shadow-drawer">
            <div className="flex items-center justify-between pb-gutter-md border-b border-light-outline mb-gutter-md">
              <h2
                id="consent-modal-title"
                className="font-headline text-headline-md text-light-on-surface"
              >
                Manage Privacy Preferences
              </h2>
              <button
                type="button"
                aria-label="Close preferences"
                onClick={closePreferences}
                className="w-8 h-8 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-secondary"
              >
                <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-gutter-md mb-gutter-xl">
              <div className="border border-light-outline p-gutter-md bg-light-surface-secondary">
                <div className="flex items-center justify-between mb-gutter-xs">
                  <span className="font-title text-title-sm text-light-on-surface">
                    Essential Storage
                  </span>
                  <span className="font-label text-label-sm uppercase tracking-wider text-champagne-dark">
                    Always Active
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-muted">
                  Required for shopping cart persistence (LocalStorage) and storing your consent choices.
                </p>
              </div>

              <label className="border border-light-outline p-gutter-md flex items-start justify-between gap-gutter-md cursor-pointer">
                <div>
                  <span className="font-title text-title-sm text-light-on-surface block mb-gutter-xs">
                    Analytics (GA4 via GTM)
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-muted block">
                    Helps us measure product discovery and storefront performance without sending personal contact details.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#202020]"
                />
              </label>

              <label className="border border-light-outline p-gutter-md flex items-start justify-between gap-gutter-md cursor-pointer">
                <div>
                  <span className="font-title text-title-sm text-light-on-surface block mb-gutter-xs">
                    Marketing (Meta Pixel via GTM)
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-muted block">
                    Allows aggregated campaign attribution when you browse products or initiate a WhatsApp enquiry.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#202020]"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-md border-t border-light-outline">
              <button
                type="button"
                onClick={rejectOptional}
                className="px-gutter-md py-gutter-sm border border-outline-strong font-label text-label-sm uppercase tracking-widest text-light-on-surface hover:border-light-primary"
              >
                Reject Optional
              </button>
              <button
                type="button"
                onClick={() => savePreferences(analytics, marketing)}
                className="px-gutter-lg py-gutter-sm bg-light-primary text-light-on-primary font-label text-label-sm uppercase tracking-widest hover:bg-champagne-dark"
              >
                Save Preferences
              </button>
            </div>
      </div>
    </div>
  );
}
