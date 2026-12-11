
import { Link } from "react-router-dom";
import {
  Heart,
  ExternalLink,
  Users,
  GitFork,
  ArrowUpRight,
  Code2,
} from "lucide-react";

import { useFavorites } from "../context/FavoritesContext";
import { useDevelopers } from "../context/DeveloperContext";

export default function DeveloperCard({ developer }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const { viewDeveloper } = useDevelopers();

  if (!developer) return null;

  const favorite = isFavorite(developer.id);

  const openProfile = () => {
    viewDeveloper(developer.login);
  };

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100/70">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-blue-50 transition-transform duration-500 group-hover:scale-150" />

      {/* Avatar and Favorite */}
      <div className="relative flex items-start justify-between">
        <div className="rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 p-1">
          <img
            src={developer.avatar_url}
            alt={`${developer.login}'s avatar`}
            className="h-16 w-16 rounded-xl object-cover"
            loading="lazy"
          />
        </div>

        <button
          type="button"
          onClick={() => toggleFavorite(developer)}
          aria-label={
            favorite ? "Remove from favorites" : "Add to favorites"
          }
          aria-pressed={favorite}
          className={`relative rounded-xl border p-2.5 transition-all duration-200 ${
            favorite
              ? "border-red-200 bg-red-50 text-red-500"
              : "border-blue-100 bg-white text-slate-400 hover:border-red-200 hover:bg-red-50 hover:text-red-500"
          }`}
        >
          <Heart
            size={18}
            fill={favorite ? "currentColor" : "none"}
          />
        </button>
      </div>

      {/* Developer details */}
      <div className="relative mt-5">
        <div className="flex items-center gap-2">
          <h3 className="truncate text-base font-bold text-slate-900">
            {developer.login}
          </h3>

          <Code2 size={15} className="shrink-0 text-blue-500" />
        </div>

        <p className="mt-1 truncate text-sm text-slate-500">
          {developer.name || "GitHub Developer"}
        </p>
      </div>

      {/* Statistics */}
      <div className="relative mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-blue-50/80 p-3">
          <div className="flex items-center gap-1.5 text-slate-500">
            <Users size={14} />
            <span className="text-[10px] font-medium uppercase tracking-wide">
              Followers
            </span>
          </div>

          <p className="mt-2 text-lg font-bold text-slate-900">
            {developer.followers == null
              ? "—"
              : developer.followers.toLocaleString()}
          </p>
        </div>

        <div className="rounded-xl bg-indigo-50/80 p-3">
          <div className="flex items-center gap-1.5 text-slate-500">
            <GitFork size={14} />
            <span className="text-[10px] font-medium uppercase tracking-wide">
              Repositories
            </span>
          </div>

          <p className="mt-2 text-lg font-bold text-slate-900">
            {developer.public_repos == null
              ? "—"
              : developer.public_repos.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="relative mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <Link
          to={`/profile/${developer.login}`}
          onClick={openProfile}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:gap-3 hover:text-blue-800"
        >
          View Profile
          <ArrowUpRight size={16} />
        </Link>

        <a
          href={developer.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
          aria-label={`Open ${developer.login}'s GitHub profile`}
        >
          <ExternalLink size={16} />
        </a>
      </div>
    </article>
  );
}
