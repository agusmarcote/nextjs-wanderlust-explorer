"use client";

import { ALL_CATEGORIES, getCategoryEmoji, destinations } from "../_data/helpers";
import { useFilter } from "../_data/use-filter";

interface FilterBarProps {
  /** Current active category (empty string = none selected). */
  activeCategory: string;
  /** Current active destination (empty string = none selected). */
  activeDestination: string;
}

/**
 * Category pills + destination dropdown.
 * Uses `useFilter` to toggle filters via URL — standard `router.replace()`.
 */
export default function FilterBar({
  activeCategory,
  activeDestination,
}: FilterBarProps) {
  const { setCategory, setDestination } = useFilter([]);

  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
      {/* ── Category pills ── */}
      <fieldset className="flex-1">
        <legend className="mb-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
          Category
        </legend>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory(null)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
              !activeCategory
                ? "bg-zinc-900 text-white shadow-xs"
                : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100"
            }`}
          >
            All
          </button>
          {ALL_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(isActive ? null : cat)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-zinc-900 text-white shadow-xs"
                    : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100"
                }`}
              >
                {getCategoryEmoji(cat)} {cat}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* ── Destination dropdown ── */}
      <fieldset className="sm:w-56">
        <legend className="mb-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
          Destination
        </legend>
        <select
          value={activeDestination}
          onChange={(e) => setDestination(e.currentTarget.value || null)}
          className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-800 shadow-xs transition-shadow focus:border-zinc-400 focus:shadow-md focus:outline-hidden"
        >
          <option value="">All destinations</option>
          {destinations.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </fieldset>
    </div>
  );
}