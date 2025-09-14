
import React, { createContext, useContext, useState, useEffect } from "react";
import { getCurrentLocale, setLocale, translate, SUPPORTED_LOCALES, formatDate, formatNumber, formatCurrency } from "@/lib/i18n";

type I18nContextType = {
  locale: string;
  changeLocale: (newLocale: string) => void;
  t: (key: string) => string;
  formatDate: (date: Date | string, options?: Intl.DateTimeFormatOptions) => string;
  formatNumber: (num: number, options?: Intl.NumberFormatOptions) => string;
  formatCurrency: (amount: number) => string;
  supportedLocales: string[];
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setCurrentLocale] = useState(getCurrentLocale());
  
  const changeLocale = (newLocale: string) => {
    setLocale(newLocale);
    setCurrentLocale(newLocale);
  };
  
  const contextValue: I18nContextType = {
    locale,
    changeLocale,
    t: (key: string) => translate(key, locale),
    formatDate,
    formatNumber,
    formatCurrency,
    supportedLocales: SUPPORTED_LOCALES
  };
  
  return (
    <I18nContext.Provider value={contextValue}>
      {children}
    </I18nContext.Provider>
  );
}

export const useI18n = (): I18nContextType => {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
};
