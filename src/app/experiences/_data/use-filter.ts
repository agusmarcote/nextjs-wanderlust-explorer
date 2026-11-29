"use client";

import { useCallback, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { filterExperiences } from "./helpers";
import type { Experience } from "@/data/experiences";

export interface FilterValues {
  search: string;
  category: string;
  destination: string;
}

/**
 * Read-only current filter values from URL search params.
 * Extracted so `useFilter` stays clean.
 */
function useFilterValues(): FilterValues {
  const searchParams = useSearchParams();
  return useMemo(
    () => ({
      search: searchParams.get("search") ?? "",
      category: searchParams.get("category") ?? "",
      destination: searchParams.get("destination") ?? "",
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      searchParams.get("search"),
      searchParams.get("category"),
      searchParams.get("destination"),
    ],
  );
}

/**
 * Central hook for reading filter state from the URL, filtering experiences,
 * and building navigation URLs that preserve other active filters.
 *
 * @param allExperiences — The full array of experiences to filter.
 *
 * @example
 * ```ts
 * const { search, category, destination, filtered, setCategory, buildHref } = useFilter(experiences);
 * ```
 */
export function useFilter(allExperiences: Experience[]) {
  const router = useRouter();
  const { search, category, destination } = useFilterValues();

  const anyActive = !!(search || category || destination);

  /* ── Filtered results ── */
  const filtered = useMemo(
    () =>
      filterExperiences(allExperiences, { search, category, destination }),
    [allExperiences, search, category, destination],
  );

  /* ── Build a URL that preserves other active filters ── */
  const buildHref = useCallback(
    (overrides: {
      search?: string | null;
      category?: string | null;
      destination?: string | null;
    }): string => {
      const usp = new URLSearchParams();

      const finalSearch =
        "search" in overrides ? overrides.search : search;
      const finalCategory =
        "category" in overrides ? overrides.category : category;
      const finalDestination =
        "destination" in overrides ? overrides.destination : destination;

      if (finalSearch) usp.set("search", finalSearch);
      if (finalCategory) usp.set("category", finalCategory);
      if (finalDestination) usp.set("destination", finalDestination);

      const qs = usp.toString();
      return qs ? `/experiences?${qs}` : "/experiences";
    },
    [search, category, destination],
  );

  /* ── Navigation helpers ── */
  const setSearch = useCallback(
    (val: string | null) => router.push(buildHref({ search: val })),
    [buildHref, router],
  );

  const setCategory = useCallback(
    (val: string | null) => router.replace(buildHref({ category: val })),
    [buildHref, router],
  );

  const setDestination = useCallback(
    (val: string | null) => router.replace(buildHref({ destination: val })),
    [buildHref, router],
  );

  const clearAll = useCallback(
    () => router.push("/experiences"),
    [router],
  );

  return {
    /** Current search term from the URL ("" if none). */
    search,
    /** Current category from the URL ("" if none). */
    category,
    /** Current destination from the URL ("" if none). */
    destination,
    /** Whether any filter is active. */
    anyActive,
    /** Filtered experience array. */
    filtered,
    /** Navigate to a new search term (pushes history). */
    setSearch,
    /** Navigate to a new category (replaces history — toggle behaviour). */
    setCategory,
    /** Navigate to a new destination (replaces history). */
    setDestination,
    /** Clear all filters and go back to the base experiences page. */
    clearAll,
    /** Build a `/experiences?…` URL preserving other active filters. */
    buildHref,
  };
}