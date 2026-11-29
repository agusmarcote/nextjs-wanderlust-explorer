"use client";

import { Suspense, useEffect, useRef } from "react";
import { experiences } from "@/data/experiences";
import Link from "next/link";
import { useFilter } from "./_data/use-filter";
import SearchBar from "./_components/search-bar";
import FilterBar from "./_components/filter-bar";
import ExperienceCard from "./_components/experience-card";

/* ── page (Suspense wrapper for useFilter / useSearchParams) ── */

export default function ExperiencesPage() {
  return (
    <Suspense fallback={<div className="px-4 py-6 sm:px-8">Loading…</div>}>
      <ExperiencesContent />
    </Suspense>
  );
}

/* ── content ── */

function ExperiencesContent() {
  const {
    search,
    category,
    destination,
    anyActive,
    filtered,
    clearAll,
  } = useFilter(experiences);

  const prevCountRef = useRef(filtered.length);

  /* ── Log filter results when query params change ── */
  useEffect(() => {
    const prevCount = prevCountRef.current;
    if (prevCount !== filtered.length) {
      console.info(
        `[Filter] ${anyActive ? "Filtered " : "All "}experiences: ${filtered.length} result${filtered.length === 1 ? "" : "s"}${search ? `, search="${search}"` : ""}${category ? `, category="${category}"` : ""}${destination ? `, destination="${destination}"` : ""}`,
      );
      prevCountRef.current = filtered.length;
    }
  }, [filtered.length, anyActive, search, category, destination]);

  return (
    <div className="px-4 py-6 sm:px-8">

      {/* ── Search & Filters ── */}
      <div className="mx-auto mb-8 max-w-5xl space-y-6">
        {/* Search bar — centered, half width */}
        <div className="flex justify-center">
          <SearchBar
            initialSearch={search}
            activeCategory={category}
            activeDestination={destination}
          />
        </div>

        {/* Filters — same line, opposite ends */}
        <FilterBar
          activeCategory={category}
          activeDestination={destination}
        />
      </div>

      {/* ── Results count ── */}
      <div className="mb-8 flex items-center justify-between">
        <p className="text-sm text-zinc-500">
          {filtered.length === 1
            ? "1 experience found"
            : `${filtered.length} experiences found`}
        </p>
        {anyActive && (
          <button
            type="button"
            onClick={clearAll}
            className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* ── Grid ── */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 px-8 py-12 text-center">
          <span className="text-3xl">🔍</span>
          <p className="text-lg font-medium text-zinc-700">
            No experiences match your search
          </p>
          <p className="text-sm text-zinc-400">
            Try adjusting your filters or search term
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
