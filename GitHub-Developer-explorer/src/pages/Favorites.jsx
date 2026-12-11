
import { Link } from "react-router-dom";
import {
  Heart,
  Code2,
  ArrowUpRight,
  Search,
  Sparkles,
} from "lucide-react";

import DeveloperCard from "../components/DeveloperCard";
import { useFavorites } from "../context/FavoritesContext";

// Background image
import cover from "../assets/gitimage.jpg";

export default function Favorites() {
  const { favorites = [] } = useFavorites();

  return (
    <main className="min-h-screen bg-[#f5f8ff] text-slate-900">

      {/* HERO HEADER WITH BACKGROUND IMAGE */}
      <section
        className="relative isolate overflow-hidden border-b border-blue-100 bg-cover bg-center bg-no-repeat px-5 py-14 text-white md:px-10 md:py-20"
        style={{
          backgroundImage: `url(${cover})`,
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 -z-10 bg-[#07142e]/80" />

        {/* Gradient overlay */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07142e]/95 via-[#0b1530]/80 to-blue-950/60" />

        {/* Decorative effects */}
        <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-500/30 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 left-1/4 -z-10 h-64 w-64 rounded-full bg-indigo-500/30 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

            {/* Heading */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-400/10 px-4 py-2 backdrop-blur-md">
                <Sparkles size={14} className="text-blue-300" />

                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-200">
                  Your personal collection
                </span>
              </div>

              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-300">
                Saved developers
              </p>

              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Favorite
                <span className="text-blue-400"> Developers.</span>
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
                Keep track of inspiring developers and revisit their
                profiles whenever you want.
              </p>
            </div>

            {/* Favorites count */}
            <div className="flex w-fit items-center gap-4 rounded-2xl border border-white/15 bg-white/10 px-6 py-5 shadow-xl backdrop-blur-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-900/40">
                <Heart size={22} />
              </div>

              <div>
                <p className="text-3xl font-extrabold text-white">
                  {favorites.length}
                </p>

                <p className="text-[9px] font-bold uppercase tracking-wider text-blue-200">
                  Saved Profiles
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAVORITES CONTENT */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-16">

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-600">
              Your collection
            </p>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {favorites.length > 0
                ? "Your Saved Developers"
                : "Build Your Collection"}
            </h2>

            <p className="mt-2 text-xs text-slate-500">
              {favorites.length > 0
                ? "All the developers you have saved in one place."
                : "Discover developers and save the profiles you like."}
            </p>
          </div>

          {favorites.length > 0 && (
            <Link
              to="/search"
              className="flex w-fit items-center gap-2 text-xs font-bold text-blue-600 transition hover:gap-3"
            >
              Discover More
              <ArrowUpRight size={16} />
            </Link>
          )}
        </div>

        {/* Developer cards */}
        {favorites.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {favorites.map((developer) => (
              <DeveloperCard
                key={developer.id || developer.login}
                developer={developer}
              />
            ))}
          </div>
        ) : (
          /* Empty favorites */
          <div className="relative overflow-hidden rounded-3xl border border-dashed border-blue-200 bg-white px-5 py-20 text-center shadow-sm">

            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-50 blur-3xl" />

            <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Heart size={34} />
            </div>

            <h3 className="relative mt-7 text-xl font-bold text-slate-900">
              No Favorites Yet
            </h3>

            <p className="relative mx-auto mt-3 max-w-sm text-xs leading-6 text-slate-500">
              Your favorite developers will appear here. Explore GitHub
              and tap the heart icon on profiles you want to save.
            </p>

            <Link
              to="/search"
              className="relative mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
            >
              <Search size={15} />
              Explore Developers
              <ArrowUpRight size={15} />
            </Link>
          </div>
        )}
      </section>

      {/* BOTTOM CTA */}
      <section className="px-5 pb-16 md:px-10">
        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl bg-[#0f172a] px-7 py-10 shadow-xl sm:flex-row sm:px-12">

          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-600/30 blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 text-blue-400">
              <Code2 size={18} />

              <span className="text-[9px] font-bold uppercase tracking-[0.2em]">
                Developer Explorer
              </span>
            </div>

            <h2 className="mt-3 text-xl font-bold text-white sm:text-2xl">
              Find more developers to inspire you.
            </h2>

            <p className="mt-2 text-xs text-slate-400">
              Explore the community and grow your collection.
            </p>
          </div>

          <Link
            to="/search"
            className="relative z-10 flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-blue-500"
          >
            Explore Now
            <ArrowUpRight size={15} />
          </Link>

        </div>
      </section>

    </main>
  );
}
