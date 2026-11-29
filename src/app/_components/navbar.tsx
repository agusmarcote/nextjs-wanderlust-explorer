"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFavorites } from "../experiences/_data/favorites-context";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/experiences", label: "Experiences" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const { favorites } = useFavorites();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-zinc-200 bg-white/90 px-4 backdrop-blur-md sm:px-8">
      {/* Brand */}
      <Link
        href="/"
        className="text-sm font-semibold text-zinc-800 tracking-tight"
      >
        ✦ Wanderlust
      </Link>

      {/* Nav links + icons */}
      <div className="flex items-center gap-1 sm:gap-0">
        {/* Desktop nav links — hidden on mobile */}
        <div className="hidden sm:flex sm:items-center sm:gap-1">
          {NAV_LINKS.map(({ href, label }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Icons — always visible */}
        <div className="flex items-center gap-0.5 sm:ml-2">
          {/* Profile */}
          <Link
            href="/profile"
            className={`flex size-8 items-center justify-center rounded-full text-lg transition-colors ${
              pathname === "/profile"
                ? "bg-zinc-900 text-white"
                : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800"
            }`}
            aria-label="Profile"
          >
            👤
          </Link>

          {/* Favorites */}
          <Link
            href="/favorites"
            className={`relative flex size-8 items-center justify-center rounded-full text-lg transition-colors ${
              pathname === "/favorites"
                ? "bg-zinc-900 text-white"
                : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800"
            }`}
            aria-label="Favorites"
          >
            ❤️
            {favorites.size > 0 && (
              <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {favorites.size}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}