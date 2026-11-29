import type { Metadata } from "next";
import { experiences } from "@/data/experiences";
import { categoryMeta, MOCK_REVIEWS, INCLUDED_ITEMS } from "../_data/helpers";
import { notFound } from "next/navigation";
import Link from "next/link";
import HeartToggle from "../_components/heart-toggle";

export const instant = false;

type Props = { params: Promise<{ id: string }> };

/* ── Page title, set on the server ── */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const exp = experiences.find((e) => e.id === Number(id));
  return { title: exp ? `${exp.title} — Wanderlust Explorer` : "Not found" };
}

export default async function ExperienceDetailPage({ params }: Props) {
  const { id } = await params;
  const exp = experiences.find((e) => e.id === Number(id));

  if (!exp) notFound();

  const meta = categoryMeta[exp.category];

  return (
    <div className="min-h-screen bg-white">
      {/* ══ BREADCRUMB ══ */}
      <div className="flex items-center gap-2 border-b border-zinc-100 px-4 py-2 text-xs text-zinc-400 sm:px-8">
        <Link href="/experiences" className="transition-colors hover:text-zinc-600">
          Experiences
        </Link>
        <span>/</span>
        <span className="text-zinc-600">{exp.title}</span>
        <span
          className={`ml-auto inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium ${meta.color}`}
        >
          {meta.emoji} {exp.category}
        </span>
      </div>

      {/* ══ HERO IMAGE ══ */}
      <section className="mx-auto max-w-6xl px-0 pb-8 pt-4 sm:px-8">
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] sm:rounded-2xl shadow-lg">
          <img
            src={exp.imageUrl}
            alt={exp.title}
            className="h-full w-full object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/50 to-transparent" />
          {/* Badge */}
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-zinc-700 shadow-xs backdrop-blur-sm">
            {meta.emoji} {exp.category}
          </span>
          {/* Heart toggle */}
          <HeartToggle experienceId={exp.id} className="right-4 top-4" />
        </div>
      </section>

      {/* ══ CONTENT + SIDEBAR ══ */}
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-8 lg:grid lg:grid-cols-[1fr_340px] lg:gap-12 lg:pt-0">
        {/* ——— MAIN COLUMN ——— */}
        <main className="space-y-8">
          {/* Title row */}
          <div>
            <h1 className="text-2xl font-bold text-zinc-900 sm:text-3xl">
              {exp.title}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-zinc-500">
              <span className="flex items-center gap-1">
                ★ <span className="font-semibold text-zinc-800">{exp.rating}</span>
              </span>
              <span className="text-zinc-300">·</span>
              <span>{exp.destination}</span>
              <span className="text-zinc-300">·</span>
              <span className={`font-medium ${meta.color}`}>
                {meta.emoji} {exp.category}
              </span>
            </div>
          </div>

          {/* About */}
          <section>
            <h2 className="mb-3 pb-2 text-lg font-semibold text-zinc-800 border-b border-zinc-200">
              About this experience
            </h2>
            <p className="mt-4 leading-7 text-zinc-600">{exp.description}</p>
          </section>

          {/* What's included */}
          <section>
            <h2 className="mb-3 pb-2 text-lg font-semibold text-zinc-800 border-b border-zinc-200">
              What&rsquo;s included
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {INCLUDED_ITEMS.map(([label, icon]) => (
                <li
                  key={label}
                  className="flex items-center gap-3 rounded-lg border border-zinc-100 bg-zinc-50 px-4 py-3 text-sm text-zinc-700"
                >
                  <span className="text-base">{icon}</span>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Destination */}
          <section>
            <h2 className="mb-3 pb-2 text-lg font-semibold text-zinc-800 border-b border-zinc-200">
              Location
            </h2>
            <div className="mt-4 flex items-center gap-4 rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-4">
              <span className="text-2xl">📍</span>
              <div>
                <span className="block text-sm font-medium text-zinc-800">
                  {exp.destination}
                </span>
                <span className="block mt-0.5 text-xs text-zinc-400">
                  Exact meeting point shared after booking.
                </span>
              </div>
            </div>
          </section>

          {/* Reviews */}
          <section>
            <h2 className="mb-3 pb-2 text-lg font-semibold text-zinc-800 border-b border-zinc-200">
              Reviews
            </h2>

            {/* Overall score */}
            <div className="mt-4 flex items-center gap-6 rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-4">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-zinc-900">{exp.rating}</span>
                <span className="mt-0.5 text-xs text-zinc-400">out of 5</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1 text-lg text-amber-400">
                  {"★".repeat(Math.round(exp.rating))}
                  <span className="text-zinc-200">
                    {"★".repeat(5 - Math.round(exp.rating))}
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">
                  Based on verified traveler reviews
                </p>
              </div>
            </div>

            {/* Review cards */}
            {MOCK_REVIEWS.map((review) => (
              <div
                key={review.name}
                className="mt-4 flex gap-3 rounded-xl border border-zinc-100 bg-white px-4 py-4 sm:gap-4 sm:px-5"
              >
                <div className="flex size-10 items-center justify-center text-xl">
                  {review.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm font-medium text-zinc-800">
                        {review.name}
                      </span>
                      <span className="block text-xs text-zinc-400">
                        {review.date}
                      </span>
                    </div>
                    <span className="flex items-center gap-0.5 text-sm text-amber-400">
                      {"★".repeat(review.rating)}
                      <span className="text-zinc-200">
                        {"★".repeat(5 - review.rating)}
                      </span>
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-zinc-500 leading-6">
                    {review.text}
                  </p>
                </div>
              </div>
            ))}
          </section>
        </main>

        {/* ——— SIDEBAR / BOOKING CARD ——— */}
        <aside className="mt-8 lg:sticky lg:top-20 lg:mt-0 lg:self-start lg:max-h-[calc(100vh-6rem)]">
          <div className="rounded-2xl border border-zinc-200 bg-white shadow-lg shadow-zinc-200/50">
            {/* Price */}
            <div className="flex items-baseline gap-1 px-6 py-5">
              <span className="text-2xl font-bold text-zinc-900">
                ${exp.price}
              </span>
              <span className="text-sm text-zinc-500">/ person</span>
            </div>

            <hr className="border-zinc-200" />

            {/* Booking form */}
            <div className="space-y-3 px-6 py-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider">
                    Date
                  </span>
                  <span className="block rounded-lg border border-zinc-200 px-3 py-2.5 text-sm text-zinc-400">
                    Pick a date
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider">
                    Guests
                  </span>
                  <span className="block rounded-lg border border-zinc-200 px-3 py-2.5 text-sm text-zinc-400">
                    1 guest
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="w-full rounded-xl bg-zinc-900 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-zinc-800 active:bg-zinc-700"
              >
                Check availability
              </button>

              <p className="text-center text-xs text-zinc-400">
                You won&rsquo;t be charged yet
              </p>
            </div>

            <hr className="border-zinc-200" />

            {/* Quick stats */}
            <div className="space-y-3 px-6 py-5 text-sm text-zinc-600">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span>★</span> Rating
                </span>
                <span className="font-medium text-zinc-800">{exp.rating}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span>🏷️</span> Category
                </span>
                <span className={meta.color}>
                  {meta.emoji} {exp.category}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span>🔄</span> Cancellation
                </span>
                <span className="text-emerald-600 font-medium">Free</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}