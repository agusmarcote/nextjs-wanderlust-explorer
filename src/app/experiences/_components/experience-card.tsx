import type { Experience } from "@/data/experiences";
import { getCategoryEmoji } from "../_data/helpers";
import Link from "next/link";
import HeartToggle from "./heart-toggle";

export default function ExperienceCard({
  experience,
}: {
  experience: Experience;
}) {
  return (
    <Link
      href={`/experiences/${experience.id}`}
      className="group relative flex flex-col overflow-hidden rounded-xl shadow-sm transition-shadow hover:shadow-lg"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={experience.imageUrl}
          alt={experience.title}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
          loading="lazy"
        />
        {/* Category badge */}
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-zinc-700 shadow-xs backdrop-blur-sm">
          {getCategoryEmoji(experience.category)} {experience.category}
        </span>
        {/* Heart toggle */}
        <HeartToggle experienceId={experience.id} className="right-3 top-3" />
      </div>

      {/* Details */}
      <div className="flex flex-col gap-0.5 px-4 pb-4 pt-3">
        <h3 className="line-clamp-1 text-[15px] font-medium leading-tight text-zinc-900">
          {experience.title}
        </h3>
        <p className="line-clamp-1 text-sm text-zinc-500">
          {experience.destination}
        </p>
        {experience.description && (
          <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
            {experience.description}
          </p>
        )}
        <div className="mt-auto flex items-start justify-between">
          <span className="text-sm text-zinc-500">
            <span className="font-semibold text-zinc-800">
              ${experience.price}
            </span>{" "}
            / person
          </span>
        </div>
      </div>
    </Link>
  );
}