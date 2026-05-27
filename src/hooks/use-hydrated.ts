"use client";

import { useEffect, useState } from "react";

/**
 * Returns true once the component has mounted on the client. Used to avoid
 * hydration mismatches when reading from the persisted Zustand store, which
 * only has real data after rehydration.
 */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
