"use client";

import { useEffect } from "react";

export default function DutchLangSetter() {
  useEffect(() => {
    const previousLang = document.documentElement.lang;
    document.documentElement.lang = "nl";
    return () => {
      document.documentElement.lang = previousLang || "en";
    };
  }, []);

  return null;
}
