
import { Link } from "react-router-dom";
import {
  Users,
  Heart,
  Search,
  ArrowUpRight,
  Code2,
  Sparkles,
  Activity,
  TrendingUp,
  Compass,
} from "lucide-react";

import { useFavorites } from "../context/FavoritesContext";
import { useDevelopers } from "../context/DeveloperContext";
import OrbitCarousel from "../components/OrbitCarousel";
import DeveloperCard from "../components/DeveloperCard";

// Import hero background image
import gitimage from "../assets/gitimage.jpg";

export default function Dashboard() {
  const { favorites = [] } = useFavorites();

  const {
    recentlyViewed = [],
    recentSearches = [],
  } = useDevelopers();

  const stats = [
    {
      title: "Developers Viewed",
      value: recentlyViewed.length,
      description: "Profiles explored",
      icon: Users,
      color: "from-blue-500 to-cyan-400",
      light: "bg-blue-50 text-blue-600",
    },
    {
      title: "Favorite Developers",
      value: favorites.length,
      description: "Saved developers",
      icon: Heart,
      color: "from-pink-500 to-rose-400",
      light: "bg-pink-50 text-pink-600",
    },
    {
      title: "Recent Searches",
      value: recentSearches.length,
      description: "Search activity",
      icon: Search,
      color: "from-violet-500 to-purple-400",
      light: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f8fc] text-slate-900">

      {/* HERO SECTION WITH GITIMAGE BACKGROUND */}
      <section
        className="relative isolate overflow-hidden bg-cover bg-center bg-no-repeat px-5 py-20 text-white md:px-10 md:py-28"
        style={{
          backgroundImage: `url(${gitimage})`,
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 -z-10 bg-[#07142e]/80" />

        {/* Gradient overlay */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07142e]/95 via-[#0b1530]/75 to-[#07142e]/50" />

        {/* Decorative background effects */}
        <div className="absolute -right-32 -top-40 -z-10 h-[450px] w-[450px] rounded-full bg-blue-600/30 blur-[100px]" />

        <div className="absolute -bottom-40 left-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-violet-600/20 blur-[100px]" />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          {/* HERO LEFT CONTENT */}
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 backdrop-blur-md">
              <Sparkles size={14} className="text-blue-300" />

              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-200">
                Developer community platform
              </span>
            </div>

            <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
              Discover the

              <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
                World of Code.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-sm leading-8 text-slate-300">
              Explore talented developers, discover amazing open-source
              projects, compare profiles, and find your next inspiration
              from the GitHub community.
            </p>

            {/* HERO BUTTONS */}
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/search"
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 text-xs font-bold text-white shadow-lg shadow-blue-900/40 transition hover:-translate-y-1 hover:bg-blue-500"
              >
                <Search size={16} />
                Explore Developers
                <ArrowUpRight size={15} />
              </Link>

              <Link
                to="/favorites"
                className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-7 py-4 text-xs font-bold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <Heart size={16} />
                My Favorites
              </Link>
            </div>

            {/* HERO STEPS */}
            <div className="mt-12 flex flex-wrap gap-7 border-t border-white/10 pt-7">
              <div>
                <p className="text-2xl font-bold text-white">01</p>
                <p className="mt-1 text-[9px] uppercase tracking-wider text-slate-400">
                  Discover
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold text-white">02</p>
                <p className="mt-1 text-[9px] uppercase tracking-wider text-slate-400">
                  Compare
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold text-white">03</p>
                <p className="mt-1 text-[9px] uppercase tracking-wider text-slate-400">
                  Connect
                </p>
              </div>
            </div>
          </div>

          {/* HERO RIGHT VISUAL */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-xl sm:p-7">

              <div className="relative z-10">

                {/* Card heading */}
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500">
                      <Code2 size={21} />
                    </div>

                    <div>
                      <p className="text-xs font-bold text-white">
                        Developer Explorer
                      </p>

                      <p className="mt-1 text-[9px] text-slate-400">
                        Community overview
                      </p>
                    </div>
                  </div>

                  <Activity size={20} className="text-cyan-300" />
                </div>

                {/* Statistics */}
                <div className="mt-7 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <Users size={20} className="text-blue-300" />

                    <p className="mt-5 text-3xl font-bold text-white">
                      {recentlyViewed.length}
                    </p>

                    <p className="mt-1 text-[9px] text-slate-400">
                      Developers viewed
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <Heart size={20} className="text-pink-300" />

                    <p className="mt-5 text-3xl font-bold text-white">
                      {favorites.length}
                    </p>

                    <p className="mt-1 text-[9px] text-slate-400">
                      Favorite profiles
                    </p>
                  </div>
                </div>

                {/* Code image */}
                <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60">
                  <img
                    src="https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=1000&q=80"
                    alt="Open source engineering setup"
                    className="h-28 w-full object-cover opacity-80 transition duration-500 hover:scale-105"
                  />
                </div>

                {/* Explore card */}
                <div className="mt-4 rounded-2xl border border-white/10 bg-gradient-to-r from-blue-600/20 to-violet-600/20 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-white">
                        Explore the community
                      </p>

                      <p className="mt-2 text-[10px] text-slate-300">
                        Find developers and open-source projects.
                      </p>
                    </div>

                    <Compass size={28} className="text-cyan-300" />
                  </div>

                  <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-blue-400 to-cyan-300" />
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between text-[9px] text-slate-400">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-400" />
                    Ready to explore
                  </span>

                  <span>Powered by GitHub API</span>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* STATS SECTION */}
      <section className="relative z-20 mx-auto -mt-1 max-w-7xl px-5 py-14 md:px-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-100/60"
              >
                <div
                  className={`absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br ${stat.color} opacity-10 blur-2xl transition group-hover:opacity-25`}
                />

                <div className="relative flex items-center justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.light}`}>
                    <Icon size={22} />
                  </div>

                  <TrendingUp size={18} className="text-slate-300" />
                </div>

                <h2 className="relative mt-7 text-4xl font-extrabold tracking-tight text-slate-900">
                  {stat.value}
                </h2>

                <p className="relative mt-2 text-xs font-bold text-slate-700">
                  {stat.title}
                </p>

                <p className="relative mt-2 text-[10px] text-slate-400">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

     
{/* FEATURED DEVELOPERS */}
<section
  className="relative isolate mx-auto max-w-[1500px] overflow-hidden bg-cover bg-center bg-no-repeat px-5 py-12 md:px-10"
  style={{
    backgroundImage: "url('/src/assets/gitimage.jpg')",
  }}
>
  {/* Dark overlay */}
  <div className="absolute inset-0 -z-10 bg-[#07142e]/75" />

  <div className="relative z-10">
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-300">
          Meet the community
        </p>

        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white">
          Featured Developers
        </h2>

        <p className="mt-2 text-xs text-slate-200">
          Discover developers from across the GitHub community.
        </p>
      </div>

      <Link
        to="/search"
        className="flex w-fit items-center gap-2 text-xs font-bold text-cyan-300 transition hover:gap-3"
      >
        View all developers
        <ArrowUpRight size={16} />
      </Link>
    </div>

    <div className="overflow-hidden rounded-3xl border border-white/20 bg-white/10 shadow-xl backdrop-blur-sm">
      <OrbitCarousel />
    </div>
  </div>
</section>


      {/* RECENTLY VIEWED */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-10">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-600">
              Your activity
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              Recently Viewed
            </h2>

            <p className="mt-2 text-xs text-slate-500">
              Continue exploring developers you visited.
            </p>
          </div>

          <Link
            to="/search"
            className="hidden items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-800 sm:flex"
          >
            Explore More
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {recentlyViewed.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recentlyViewed.slice(0, 6).map((developer) => (
              <DeveloperCard
                key={developer.id || developer.login}
                developer={developer}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-blue-200 bg-white px-5 py-16 text-center">
            <Users size={30} className="mx-auto text-blue-500" />

            <h3 className="mt-5 text-sm font-bold">
              No developers viewed yet
            </h3>

            <p className="mt-2 text-xs text-slate-500">
              Start exploring GitHub developers and they will appear here.
            </p>

            <Link
              to="/search"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-blue-700"
            >
              Start Exploring
              <ArrowUpRight size={14} />
            </Link>
          </div>
        )}
      </section>

      {/* RECENT SEARCHES */}
      <section className="bg-white px-5 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-600">
                Search history
              </p>

              <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
                Recent Searches
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Search size={21} />
            </div>
          </div>

          {recentSearches.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {recentSearches.map((search, index) => (
                <Link
                  key={`${search}-${index}`}
                  to={`/search?q=${encodeURIComponent(search)}`}
                  className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f8faff] px-5 py-3 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                >
                  <Search size={13} className="text-blue-500" />
                  @{search}
                  <ArrowUpRight size={13} className="text-slate-300 group-hover:text-blue-600" />
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-[#f8faff] px-5 py-10 text-center">
              <p className="text-xs text-slate-500">
                Your recent searches will appear here.
              </p>

              <Link
                to="/search"
                className="mt-3 inline-block text-xs font-bold text-blue-600 hover:underline"
              >
                Search developers
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-5 py-16 md:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-800 to-[#111b3b] px-7 py-14 text-center shadow-xl shadow-blue-200/50 sm:px-12">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="relative z-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur">
              <Code2 size={25} />
            </div>

            <h2 className="mt-6 text-3xl font-extrabold text-white sm:text-4xl">
              Find Your Next Inspiration.
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-xs leading-7 text-blue-100 sm:text-sm">
              Discover talented developers, explore their work,
              and find inspiration from the open-source community.
            </p>

            <Link
              to="/search"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-xs font-bold uppercase tracking-wider text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Explore GitHub
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
