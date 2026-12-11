
import { useState } from "react";
import { Search, X, Sparkles, Loader2 } from "lucide-react";
import { useDevelopers } from "../context/DeveloperContext";

export default function SearchBar() {
  const [query, setQuery] = useState("");

  const { searchUsers, loading, error } = useDevelopers();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const username = query.trim();

    if (!username || loading) return;

    try {
      await searchUsers(username, 1);
    } catch (err) {
      console.error("Search failed:", err);
    }
  };

  const clearSearch = () => {
    setQuery("");
  };

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className="group flex w-full max-w-2xl items-center gap-3 rounded-2xl border border-blue-100 bg-white p-2 shadow-lg shadow-blue-100/50 transition-all duration-300 focus-within:border-blue-400 focus-within:shadow-xl focus-within:shadow-blue-100"
      >
        {/* Search icon */}
        <div className="ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-focus-within:bg-blue-600 group-focus-within:text-white">
          <Search size={21} />
        </div>

        {/* Input */}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search GitHub developers..."
          aria-label="Search GitHub developers"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent py-3 text-sm font-medium text-slate-800 outline-none placeholder:text-slate-400"
        />

        {/* Clear button */}
        {query && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Clear search"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={17} />
          </button>
        )}

        {/* Search button */}
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-xs font-bold text-white shadow-md shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-300 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Searching
            </>
          ) : (
            <>
              <span>Search</span>
              <Sparkles size={15} />
            </>
          )}
        </button>
      </form>

      {/* Helper text */}
      <p className="mt-3 flex items-center gap-2 text-xs text-slate-400">
        <Sparkles size={13} className="text-blue-500" />
        Discover developers and explore their GitHub profiles.
      </p>
    </div>
  );
}
