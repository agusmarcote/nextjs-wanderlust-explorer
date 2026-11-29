"use client";

import { useState, useEffect, useCallback, type FormEvent } from "react";
import { useFilter } from "../_data/use-filter";

interface SearchBarProps {
  /** Current search value from the URL (initial value). */
  initialSearch: string;
  /** Current category filter (preserved when submitting search). */
  activeCategory: string;
  /** Current destination filter (preserved when submitting search). */
  activeDestination: string;
}

export default function SearchBar({
  initialSearch,
  activeCategory,
  activeDestination,
}: SearchBarProps) {
  const [value, setValue] = useState(initialSearch);
  const { setSearch, buildHref } = useFilter([]);

  /* ── Sync input value when the initialSearch prop changes (e.g. browser Back) ── */
  useEffect(() => {
    setValue(initialSearch);
  }, [initialSearch]);

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const trimmed = value.trim();
      setSearch(trimmed || null);
    },
    [value, setSearch],
  );

  const handleClear = useCallback(() => {
    setValue("");
    setSearch(null);
  }, [setSearch]);

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-lg items-center gap-1.5 sm:gap-3"
    >
      <div className="relative flex-1 min-w-0">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search experiences…"
          className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 pl-9 text-sm text-zinc-800 shadow-xs placeholder:text-zinc-400 transition-shadow focus:border-zinc-400 focus:shadow-md focus:outline-hidden sm:px-4 sm:pl-10"
        />
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-zinc-400 sm:text-base">
          🔍
        </span>
      </div>
      <button
        type="submit"
        className="whitespace-nowrap rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 sm:px-5"
      >
        Search
      </button>
      {initialSearch && (
        <button
          type="button"
          onClick={handleClear}
          className="whitespace-nowrap rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 sm:px-4"
        >
          Clear
        </button>
      )}
    </form>
  );
}