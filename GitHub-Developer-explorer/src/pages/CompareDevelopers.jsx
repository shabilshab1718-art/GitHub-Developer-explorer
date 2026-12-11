
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  GitCompareArrows,
  Users,
  GitFork,
  BookOpen,
  Code2,
  ArrowUpRight,
  Search,
  Sparkles,
  Trophy,
  MapPin,
  Building2,
} from "lucide-react";

import { getDeveloper } from "../services/githubAPI";
import gitimage from "../assets/gitimage.jpg";

export default function CompareDevelopers() {
  const [usernameA, setUsernameA] = useState("");
  const [usernameB, setUsernameB] = useState("");

  const [developerA, setDeveloperA] = useState(null);
  const [developerB, setDeveloperB] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const compare = async (e) => {
    e.preventDefault();

    if (!usernameA.trim() || !usernameB.trim()) {
      setError("Please enter both GitHub usernames.");
      return;
    }

    if (
      usernameA.trim().toLowerCase() ===
      usernameB.trim().toLowerCase()
    ) {
      setError("Please choose two different developers.");
      return;
    }

    setLoading(true);
    setError("");
    setDeveloperA(null);
    setDeveloperB(null);

    try {
      const [a, b] = await Promise.all([
        getDeveloper(usernameA.trim()),
        getDeveloper(usernameB.trim()),
      ]);

      setDeveloperA(a);
      setDeveloperB(b);
    } catch {
      setError(
        "Unable to find one or both developers. Check the usernames and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const metrics = [
    {
      label: "Followers",
      key: "followers",
      icon: Users,
      description: "Community audience",
    },
    {
      label: "Following",
      key: "following",
      icon: Users,
      description: "Developers followed",
    },
    {
      label: "Public Repositories",
      key: "public_repos",
      icon: BookOpen,
      description: "Open-source projects",
    },
    {
      label: "Public Gists",
      key: "public_gists",
      icon: GitFork,
      description: "Code snippets shared",
    },
  ];

  return (
    <main className="min-h-screen bg-cover bg-center bg-fixed text-slate-900">

      {/* HERO SECTION */}
      <section
        className="relative isolate overflow-hidden border-b border-white/10 bg-cover bg-center px-5 py-14 md:px-10 md:py-20"
        style={{ backgroundImage: `url(${gitimage})` }}
      >
        <div className="absolute inset-0 -z-10 bg-[#07142e]/80" />

        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
                <Sparkles size={14} className="text-blue-300" />
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-100">
                  Developer comparison
                </span>
              </div>

              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-300">
                Analyze the community
              </p>

              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Compare
                <span className="text-blue-400"> Developers.</span>
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-7 text-blue-100/80">
                Compare GitHub profiles, explore developer statistics,
                and discover how two developers stack up.
              </p>
            </div>

            <div className="flex w-fit items-center gap-4 rounded-2xl border border-white/20 bg-white/10 px-6 py-5 shadow-xl backdrop-blur-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-900/40">
                <GitCompareArrows size={22} />
              </div>

              <div>
                <p className="text-xl font-extrabold text-white">
                  1 vs 1
                </p>
                <p className="text-[9px] font-bold uppercase tracking-wider text-blue-100/70">
                  Profile comparison
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* COMPARISON SECTION */}
      <section className="relative mx-auto max-w-7xl px-5 py-14 md:px-10">

        <div className="mb-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-400">
            Start comparing
          </p>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Choose Your Developers
          </h2>

          <p className="mt-2 text-xs text-blue-100/70">
            Enter two GitHub usernames to see their statistics side by side.
          </p>
        </div>

        {/* COMPARISON FORM */}
        <form
          onSubmit={compare}
          className="rounded-3xl border border-blue-100 bg-white p-5 shadow-xl shadow-black/10 md:p-8"
        >
          <div className="grid gap-5 md:grid-cols-[1fr_auto_1fr] md:items-center">

            {/* FIRST DEVELOPER */}
            <div>
              <label className="mb-3 block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                First Developer
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f8faff] px-4 transition focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-50">
                <Search size={17} className="shrink-0 text-blue-500" />

                <input
                  value={usernameA}
                  onChange={(e) => setUsernameA(e.target.value)}
                  placeholder="Enter GitHub username"
                  className="h-14 w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* VS */}
            <div className="flex items-center justify-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-[11px] font-extrabold text-blue-600">
                VS
              </div>
            </div>

            {/* SECOND DEVELOPER */}
            <div>
              <label className="mb-3 block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Second Developer
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f8faff] px-4 transition focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-50">
                <Search size={17} className="shrink-0 text-blue-500" />

                <input
                  value={usernameB}
                  onChange={(e) => setUsernameB(e.target.value)}
                  placeholder="Enter GitHub username"
                  className="h-14 w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="mt-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs text-red-600">
              {error}
            </div>
          )}

          <div className="mt-7 flex flex-col justify-between gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center">

            <p className="text-[10px] text-slate-400">
              Enter valid public GitHub usernames.
            </p>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-4 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Comparing...
                </>
              ) : (
                <>
                  <GitCompareArrows size={16} />
                  Compare Developers
                  <ArrowUpRight size={15} />
                </>
              )}
            </button>

          </div>
        </form>

        {/* COMPARISON RESULTS */}
        {developerA && developerB && (
          <section className="mt-14">

            <div className="mb-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-400">
                Comparison results
              </p>

              <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                Developer Overview
              </h2>

              <p className="mt-2 text-xs text-blue-100/70">
                A side-by-side look at both GitHub profiles.
              </p>
            </div>

            {/* PROFILE CARDS */}
            <div className="grid gap-5 md:grid-cols-2">

              {[developerA, developerB].map((developer, index) => (
                <div
                  key={developer.id}
                  className="group relative overflow-hidden rounded-3xl border border-blue-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/20"
                >
                  <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-blue-50 blur-2xl" />

                  <div className="relative flex flex-col items-center text-center sm:flex-row sm:text-left">

                    <img
                      src={developer.avatar_url}
                      alt={developer.login}
                      className="h-24 w-24 rounded-2xl border-4 border-white object-cover shadow-lg ring-1 ring-blue-100"
                    />

                    <div className="mt-5 sm:ml-5 sm:mt-0">
                      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-600">
                        Developer {index + 1}
                      </p>

                      <h3 className="mt-2 text-xl font-extrabold text-slate-900">
                        {developer.name || developer.login}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        @{developer.login}
                      </p>

                      <a
                        href={developer.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 hover:text-blue-800"
                      >
                        View GitHub Profile
                        <ArrowUpRight size={13} />
                      </a>
                    </div>

                  </div>

                  {developer.bio && (
                    <p className="relative mt-6 border-t border-slate-100 pt-5 text-xs leading-6 text-slate-500">
                      {developer.bio}
                    </p>
                  )}

                  <div className="relative mt-5 flex flex-wrap gap-4 text-[10px] text-slate-500">

                    {developer.location && (
                      <span className="flex items-center gap-1.5">
                        <MapPin size={13} className="text-blue-500" />
                        {developer.location}
                      </span>
                    )}

                    {developer.company && (
                      <span className="flex items-center gap-1.5">
                        <Building2 size={13} className="text-blue-500" />
                        {developer.company}
                      </span>
                    )}

                  </div>
                </div>
              ))}

            </div>

            {/* STATISTICS TABLE */}
            <div className="mt-8 overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm">

              <div className="border-b border-blue-100 bg-[#f8faff] px-6 py-5">
                <h3 className="text-sm font-bold text-slate-900">
                  Statistics Comparison
                </h3>

                <p className="mt-1 text-[10px] text-slate-500">
                  Compare the public activity of both developers.
                </p>
              </div>

              {/* TABLE HEADER */}
              <div className="grid grid-cols-[1fr_1fr_1fr] border-b border-slate-100 bg-white">

                <div className="p-4 text-[9px] font-bold uppercase tracking-wider text-slate-400 sm:p-6">
                  Metrics
                </div>

                {[developerA, developerB].map((developer) => (
                  <div
                    key={developer.id}
                    className="flex flex-col items-center justify-center gap-2 p-4 text-center sm:p-6"
                  >
                    <img
                      src={developer.avatar_url}
                      alt={developer.login}
                      className="h-10 w-10 rounded-full border-2 border-blue-100"
                    />

                    <span className="max-w-full truncate text-[10px] font-bold text-slate-700">
                      {developer.login}
                    </span>
                  </div>
                ))}

              </div>

              {/* METRIC ROWS */}
              {metrics.map((metric) => {
                const Icon = metric.icon;
                const valueA = developerA[metric.key] ?? 0;
                const valueB = developerB[metric.key] ?? 0;

                return (
                  <div
                    key={metric.key}
                    className="grid grid-cols-[1fr_1fr_1fr] items-center border-t border-slate-100 transition hover:bg-blue-50/40"
                  >

                    <div className="p-4 sm:p-6">
                      <div className="flex items-center gap-2">
                        <Icon size={15} className="shrink-0 text-blue-600" />

                        <span className="text-[10px] font-bold text-slate-700 sm:text-xs">
                          {metric.label}
                        </span>
                      </div>

                      <p className="mt-1 hidden text-[9px] text-slate-400 sm:block">
                        {metric.description}
                      </p>
                    </div>

                    {/* DEVELOPER A VALUE */}
                    <div
                      className={`p-4 text-center sm:p-6 ${
                        valueA > valueB ? "bg-blue-50/70" : ""
                      }`}
                    >
                      <span
                        className={`text-lg font-extrabold sm:text-2xl ${
                          valueA > valueB
                            ? "text-blue-600"
                            : "text-slate-700"
                        }`}
                      >
                        {valueA.toLocaleString()}
                      </span>

                      {valueA > valueB && (
                        <div className="mt-1 flex items-center justify-center gap-1 text-[8px] font-bold uppercase text-blue-600">
                          <Trophy size={10} />
                          Higher
                        </div>
                      )}
                    </div>

                    {/* DEVELOPER B VALUE */}
                    <div
                      className={`p-4 text-center sm:p-6 ${
                        valueB > valueA ? "bg-blue-50/70" : ""
                      }`}
                    >
                      <span
                        className={`text-lg font-extrabold sm:text-2xl ${
                          valueB > valueA
                            ? "text-blue-600"
                            : "text-slate-700"
                        }`}
                      >
                        {valueB.toLocaleString()}
                      </span>

                      {valueB > valueA && (
                        <div className="mt-1 flex items-center justify-center gap-1 text-[8px] font-bold uppercase text-blue-600">
                          <Trophy size={10} />
                          Higher
                        </div>
                      )}
                    </div>

                  </div>
                );
              })}

            </div>
          </section>
        )}

        {/* EMPTY STATE */}
        {!developerA && !developerB && !loading && (
          <div className="mt-10 rounded-3xl border border-dashed border-blue-200 bg-white px-5 py-14 text-center shadow-sm">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <GitCompareArrows size={28} />
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-900">
              Ready to Compare?
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-slate-500">
              Enter two GitHub usernames above to compare their followers,
              repositories, following, and public gists.
            </p>

          </div>
        )}

      </section>

      {/* BOTTOM CTA */}
      <section
        className="relative isolate overflow-hidden bg-cover bg-center px-5 py-16 md:px-10"
        style={{ backgroundImage: `url(${gitimage})` }}
      >
        <div className="absolute inset-0 -z-10 bg-[#07142e]/85" />

        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-600/30 blur-3xl" />

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl border border-white/10 bg-white/5 px-7 py-10 shadow-xl backdrop-blur-md sm:flex-row sm:px-12">

          <div>
            <div className="flex items-center gap-2 text-blue-300">
              <Code2 size={18} />

              <span className="text-[9px] font-bold uppercase tracking-[0.2em]">
                Developer Explorer
              </span>
            </div>

            <h2 className="mt-3 text-xl font-bold text-white sm:text-2xl">
              Discover more developers.
            </h2>

            <p className="mt-2 text-xs text-blue-100/70">
              Explore GitHub and find your next inspiration.
            </p>
          </div>

          <Link
            to="/search"
            className="flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-white transition hover:-translate-y-1 hover:bg-blue-500"
          >
            Explore Developers
            <ArrowUpRight size={15} />
          </Link>

        </div>
      </section>

    </main>
  );
}
