
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Search,
  Star,
  GitFork,
  Code2,
  BookOpen,
  ArrowUpRight,
  Sparkles,
  CalendarDays,
  Filter,
  ExternalLink,
  FolderGit2,
} from "lucide-react";

import { getRepositories } from "../services/githubAPI";
import gitimage from "../assets/gitimage.jpg";

export default function Repositories() {
  const { username } = useParams();

  const [repos, setRepos] = useState([]);
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("All");
  const [sort, setSort] = useState("stars");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;

    const fetchRepos = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await getRepositories(username);

        if (active) {
          setRepos(Array.isArray(data) ? data : []);
        }
      } catch {
        if (active) {
          setRepos([]);
          setError("Unable to load repositories. Please try again.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchRepos();

    return () => {
      active = false;
    };
  }, [username, retryCount]);

  const languages = useMemo(
    () => [
      "All",
      ...new Set(repos.map((repo) => repo.language).filter(Boolean)),
    ],
    [repos]
  );

  const filteredRepos = useMemo(() => {
    return [...repos]
      .filter((repo) =>
        repo.name.toLowerCase().includes(search.toLowerCase())
      )
      .filter(
        (repo) => language === "All" || repo.language === language
      )
      .sort((a, b) =>
        sort === "stars"
          ? (b.stargazers_count || 0) - (a.stargazers_count || 0)
          : new Date(b.created_at) - new Date(a.created_at)
      );
  }, [repos, search, language, sort]);

  const totalStars = repos.reduce(
    (total, repo) => total + (repo.stargazers_count || 0),
    0
  );

  const totalForks = repos.reduce(
    (total, repo) => total + (repo.forks_count || 0),
    0
  );

  const stats = [
    {
      label: "Repositories",
      value: repos.length,
      icon: BookOpen,
    },
    {
      label: "Total Stars",
      value: totalStars.toLocaleString(),
      icon: Star,
    },
    {
      label: "Total Forks",
      value: totalForks.toLocaleString(),
      icon: GitFork,
    },
  ];

  return (
    <main className="min-h-screen bg-transparent text-slate-900">

      {/* HERO SECTION */}
      <section
        className="relative isolate overflow-hidden border-b border-white/10 bg-cover bg-center bg-no-repeat px-5 py-14 text-white md:px-10 md:py-16"
        style={{ backgroundImage: `url(${gitimage})` }}
      >
        <div className="absolute inset-0 -z-10 bg-[#07142e]/80" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07142e]/95 via-[#0b1530]/80 to-blue-950/60" />

        <div className="absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 -z-10 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 backdrop-blur-md">
            <Sparkles size={14} className="text-cyan-300" />
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-200">
              Open source explorer
            </span>
          </div>

          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-cyan-300">
            Developer workspace
          </p>

          <h1 className="mt-3 break-words text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            <span className="text-blue-300">@{username}</span>
            <span className="block sm:inline"> / Repositories</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-200">
            Explore projects, discover technologies, and browse the
            open-source work published by this developer.
          </p>

          <a
            href={`https://github.com/${encodeURIComponent(username)}`}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-900/40 transition hover:-translate-y-1 hover:bg-blue-500"
          >
            View GitHub Profile
            <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="mx-auto max-w-7xl px-5 pt-12 md:px-10">
        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/20 bg-white/90 p-6 shadow-lg backdrop-blur-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={20} />
                  </div>
                  <ArrowUpRight size={17} className="text-slate-300" />
                </div>

                <h2 className="mt-5 text-3xl font-extrabold text-slate-900">
                  {stat.value}
                </h2>

                <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* REPOSITORY SECTION */}
      <section
        className="relative isolate mx-auto mt-10 max-w-7xl overflow-hidden rounded-3xl bg-cover bg-center bg-no-repeat px-5 py-14 md:px-10"
        style={{ backgroundImage: `url(${gitimage})` }}
      >
        <div className="absolute inset-0 -z-10 bg-[#07142e]/80" />

        <div className="relative z-10 mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-300">
              Explore projects
            </p>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Public Repositories
            </h2>

            <p className="mt-2 text-xs text-slate-200">
              {loading
                ? "Fetching repositories..."
                : `${filteredRepos.length} of ${repos.length} repositories`}
            </p>
          </div>

          <Link
            to="/search"
            className="flex w-fit items-center gap-2 text-xs font-bold text-cyan-300 transition hover:gap-3"
          >
            Explore Developers
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* SEARCH AND FILTERS */}
        <div className="relative z-10 mb-8 grid gap-4 rounded-2xl border border-white/20 bg-white/95 p-5 shadow-lg md:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f8faff] px-4 transition focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-50">
            <Search size={17} className="shrink-0 text-blue-500" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search repositories..."
              className="h-12 w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f8faff] px-4">
            <Filter size={17} className="shrink-0 text-blue-500" />

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="h-12 w-full bg-transparent text-xs text-slate-700 outline-none"
            >
              {languages.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All Languages" : item}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f8faff] px-4">
            <Code2 size={17} className="shrink-0 text-blue-500" />

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-12 w-full bg-transparent text-xs text-slate-700 outline-none"
            >
              <option value="stars">Most Stars</option>
              <option value="date">Recently Created</option>
            </select>
          </div>
        </div>

        {/* LOADING STATE */}
        {loading && (
          <div className="relative z-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-blue-100 bg-white p-6"
              >
                <div className="h-5 w-2/3 rounded bg-slate-200" />
                <div className="mt-5 h-3 w-full rounded bg-slate-100" />
                <div className="mt-2 h-3 w-4/5 rounded bg-slate-100" />
                <div className="mt-8 h-3 w-1/2 rounded bg-slate-100" />
              </div>
            ))}
          </div>
        )}

        {/* ERROR STATE */}
        {!loading && error && (
          <div className="relative z-10 rounded-2xl border border-red-100 bg-white px-5 py-14 text-center">
            <p className="text-sm font-bold text-red-600">
              Unable to load repositories
            </p>
            <p className="mt-2 text-xs text-slate-500">{error}</p>

            <button
              onClick={() => setRetryCount((count) => count + 1)}
              className="mt-5 rounded-lg bg-blue-600 px-5 py-3 text-xs font-bold text-white hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* REPOSITORY CARDS */}
        {!loading && !error && filteredRepos.length > 0 && (
          <div className="relative z-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRepos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <FolderGit2 size={21} />
                  </div>

                  <ExternalLink
                    size={17}
                    className="text-slate-300 transition group-hover:text-blue-600"
                  />
                </div>

                <h3 className="mt-5 break-words text-base font-bold text-slate-900 transition group-hover:text-blue-600">
                  {repo.name}
                </h3>

                <p className="mt-3 min-h-[60px] text-xs leading-6 text-slate-500">
                  {repo.description ||
                    "No description available for this repository."}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-100 pt-5">
                  <span className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500">
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                    {repo.language || "Unknown"}
                  </span>

                  <span className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500">
                    <Star size={13} className="text-amber-500" />
                    {(repo.stargazers_count || 0).toLocaleString()}
                  </span>

                  <span className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500">
                    <GitFork size={13} className="text-blue-500" />
                    {(repo.forks_count || 0).toLocaleString()}
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-2 text-[9px] text-slate-400">
                  <CalendarDays size={13} />
                  Created {new Date(repo.created_at).toLocaleDateString()}
                </div>
              </a>
            ))}
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && filteredRepos.length === 0 && (
          <div className="relative z-10 rounded-3xl border border-dashed border-blue-200 bg-white px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <FolderGit2 size={28} />
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-900">
              No Repositories Found
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-slate-500">
              No repositories match your current search or language filter.
              Try changing your filters.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setLanguage("All");
                setSort("stars");
              }}
              className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-blue-700"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* BOTTOM CTA */}
      <section className="px-5 py-16 md:px-10">
        <div
          className="relative isolate mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl bg-cover bg-center px-7 py-10 text-white sm:flex-row sm:px-12"
          style={{ backgroundImage: `url(${gitimage})` }}
        >
          <div className="absolute inset-0 -z-10 bg-[#07142e]/85" />

          <div className="absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full bg-blue-600/30 blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 text-cyan-300">
              <Code2 size={18} />
              <span className="text-[9px] font-bold uppercase tracking-[0.2em]">
                Developer Explorer
              </span>
            </div>

            <h2 className="mt-3 text-xl font-bold text-white sm:text-2xl">
              Discover projects. Get inspired.
            </h2>

            <p className="mt-2 text-xs text-slate-200">
              Explore more developers and their open-source work.
            </p>
          </div>

          <Link
            to="/search"
            className="relative z-10 flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-blue-500"
          >
            Explore Developers
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
