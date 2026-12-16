"use client";

import { useCallback, useEffect, useState } from "react";
import { SITE } from "@/lib/site";

/** A value kept in localStorage under SITE.storagePrefix + key. Reads after mount, so the static HTML never depends on it. */
export function useStored<T>(key: string, initial: T, valid: (v: unknown) => v is T) {
  const full = SITE.storagePrefix + key;
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let next = initial;
    try {
      const raw = window.localStorage.getItem(full);
      if (raw !== null) {
        const parsed: unknown = JSON.parse(raw);
        if (valid(parsed)) next = parsed;
      }
    } catch {
      /* storage blocked or corrupt: keep the default */
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read browser storage once after mount
    setValue(next);
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-read only when the key changes
  }, [full]);

  const update = useCallback(
    (next: T) => {
      setValue(next);
      try {
        window.localStorage.setItem(full, JSON.stringify(next));
      } catch {
        /* storage blocked: the change lasts for this visit only */
      }
    },
    [full],
  );

  return [value, update, ready] as const;
}

export const isStringArray = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === "string");
export const isHemisphere = (v: unknown): v is "north" | "south" => v === "north" || v === "south";
