"use client";

import { useFavorites } from "../experiences/_data/favorites-context";
import Link from "next/link";

export default function ProfilePage() {
  const { favorites } = useFavorites();
  const count = favorites.size;

  /* ── Mock user ── */
  const user = {
    name: "Alex Rivera",
    avatar: "🧑‍🌄",
    memberSince: "January 2026",
    bio: "Adventure seeker & culture enthusiast. Always looking for authentic travel experiences off the beaten path.",
    location: "San Francisco, CA",
    tripsCompleted: 12,
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-8">
      {/* ── Profile card ── */}
      <div className="flex flex-col items-center gap-6 rounded-2xl border border-zinc-200 bg-white p-10 shadow-sm sm:flex-row sm:items-start sm:gap-8">
        <div className="flex size-24 items-center justify-center rounded-full bg-zinc-100 text-5xl sm:size-28 sm:text-6xl">
          {user.avatar}
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-3xl font-bold text-zinc-900 sm:text-4xl">{user.name}</h1>
          <p className="mt-1 text-base text-zinc-500">📍 {user.location}</p>
          <p className="mt-0.5 text-sm text-zinc-400">
            Member since {user.memberSince}
          </p>
          <p className="mt-4 leading-7 text-zinc-600">{user.bio}</p>
        </div>
      </div>

      {/* ── Saved favorites link ── */}
      <div className="mt-8 flex justify-center">
        <Link
          href="/favorites"
          className="group inline-flex w-full max-w-md items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white px-6 py-5 shadow-sm transition-colors hover:border-red-200 hover:bg-red-50"
        >
          <span className="flex items-center gap-3 text-base font-medium text-zinc-700 group-hover:text-red-600">
            <span className="text-xl">❤️</span>
            Saved favorites
          </span>
          <span className="inline-flex items-center justify-center rounded-full bg-zinc-100 px-3 py-0.5 text-sm font-semibold text-zinc-800 group-hover:bg-red-100 group-hover:text-red-600">
            {count}
          </span>
        </Link>
      </div>
    </div>
  );
}