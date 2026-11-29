"use client";

import { useFavorites } from "../_data/favorites-context";

export default function HeartToggle({
  experienceId,
  className = "",
}: {
  experienceId: number;
  /** Optional extra classes (e.g. positioning). */
  className?: string;
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const liked = isFavorite(experienceId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();       // don't navigate
    e.stopPropagation();      // don't bubble to Link
    toggleFavorite(experienceId);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
      className={`absolute flex size-8 items-center justify-center rounded-full text-lg shadow-xs backdrop-blur-sm transition-colors ${className} ${
        liked
          ? "bg-white/90 text-red-500"
          : "bg-white/70 text-white hover:bg-white/90 hover:text-red-400"
      }`}
    >
      {liked ? "❤️" : "🤍"}
    </button>
  );
}