"use client";
import { useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
};
const get = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light") as "dark" | "light";

/** Current theme from <html data-theme>, updated live when the toggle changes it. */
export const useTheme = () => useSyncExternalStore(subscribe, get, () => "dark" as const);
