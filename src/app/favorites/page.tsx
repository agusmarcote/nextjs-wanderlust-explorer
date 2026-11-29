"use client";

import { useFavorites } from "../experiences/_data/favorites-context";
import { experiences } from "@/data/experiences";
import ExperienceCard from "../experiences/_components/experience-card";
import Link from "next/link";

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const saved = experiences.filter((e) => favorites.has(e.id));
  const count = saved.length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8">
      {/* ── Heading ── */}
      <div className="mb-8 flex items-center gap-3">
        <span className="text-2xl">❤️</span>
        <h1 className="text-2xl font-bold text-zinc-900">Your favorites</h1>
        <span className="inline-flex items-center justify-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600">
          {count}
        </span>
      </div>

      {/* ── Grid ── */}
      {count > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {saved.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 px-6 py-12 text-center sm:px-8">
          <span className="text-4xl sm:text-3xl">💛</span>
          <p className="text-base font-medium text-zinc-700 sm:text-lg">
            No favorites yet
          </p>
          <p className="text-sm text-zinc-400">
            Start exploring and heart the experiences you love
          </p>
          <Link
            href="/experiences"
            className="rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
          >
            Browse experiences
          </Link>
        </div>
      )}
    </div>
  );
}