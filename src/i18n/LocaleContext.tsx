"use client";

import React, { createContext, useContext, useEffect } from "react";
import type { Locale } from "./config";
import { getMessages, type Messages } from "./messages";

interface LocaleContextValue {
  locale: Locale;
  messages: Messages;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "nl",
  messages: getMessages("nl"),
});

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LocaleContext.Provider
      value={{
        locale,
        messages: getMessages(locale),
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): Locale {
  return useContext(LocaleContext).locale;
}

export function useMessages(): Messages {
  return useContext(LocaleContext).messages;
}
