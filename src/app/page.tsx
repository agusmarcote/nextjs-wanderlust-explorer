import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center bg-gradient-to-br from-amber-50 via-white to-sky-100 px-4">
      <main className="flex w-full max-w-4xl flex-col items-center justify-center text-center">
        {/* Badge */}
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-4 py-1.5 text-sm font-medium text-amber-800">
          <span className="size-2 rounded-full bg-amber-500" />
          Curated travel experiences
        </span>

        {/* Hero headline */}
        <h1 className="mt-8 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-6xl">
          Your next great adventure
          <br />
          <span className="text-amber-600">
            starts here
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-7">
          Discover hand-picked experiences from around the globe — from
          street-food tours in Bangkok to glacier hikes in Iceland. Search,
          filter, and save your favorites to plan the trip of a lifetime.
        </p>

        {/* CTA button */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/experiences"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-8 text-base font-semibold text-white transition-all hover:scale-105 hover:bg-zinc-800 active:scale-95"
          >
            Explore experiences →
          </Link>
        </div>

        {/* Stats row */}
        <div className="mt-12 grid w-full max-w-2xl grid-cols-3 gap-6 sm:mt-16 sm:gap-8">
          {[
            { value: "100+", label: "Experiences" },
            { value: "30+", label: "Destinations" },
            { value: "5", label: "Categories" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="text-2xl font-bold text-zinc-900 sm:text-3xl">
                {stat.value}
              </span>
              <span className="text-xs text-zinc-500 sm:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Category tags preview */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {["Adventure", "Culture", "Food", "Wellness", "Nature"].map(
            (category) => (
              <Link
                key={category}
                href={`/experiences?category=${encodeURIComponent(category)}`}
                className="rounded-full bg-amber-50 px-4 py-1.5 text-sm font-medium text-amber-700 transition-colors hover:bg-amber-200 hover:text-amber-800"
              >
                {category}
              </Link>
            ),
          )}
        </div>
      </main>
    </div>
  );
}
