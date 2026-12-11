
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import SearchBar from "../components/SearchBar";
import DeveloperCard from "../components/DeveloperCard";
import { useDevelopers } from "../context/DeveloperContext";

export default function SearchDevelopers() {
  const {
    developers,
    searchUsers,
    loading,
    error,
    totalCount,
    page,
  } = useDevelopers();

  const [params] = useSearchParams();

  useEffect(() => {
    const query = params.get("q");

    if (query) {
      searchUsers(query, 1);
    }
  }, [params]);

  return (
    <main className="min-h-screen bg-[#eaeaea] px-5 py-12 md:px-10">
      <div className="mx-auto max-w-7xl">

        <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500">
          Find your community
        </p>

        <h1 className="mb-8 mt-3 text-4xl font-bold">
          Explore Developers
        </h1>

        <SearchBar />

        {loading && (
          <p className="py-10 text-sm text-neutral-500">
            Searching GitHub developers...
          </p>
        )}

        {error && (
          <p className="mt-6 bg-red-100 p-4 text-sm text-red-700">
            {error}
          </p>
        )}

        {!loading && developers.length > 0 && (
          <>
            <div className="mb-6 mt-10 flex items-center justify-between">
              <h2 className="text-lg font-bold">
                Search Results
              </h2>

              <p className="text-xs text-neutral-500">
                {totalCount.toLocaleString()} results
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {developers.map((developer) => (
                <DeveloperCard
                  key={developer.id}
                  developer={developer}
                />
              ))}
            </div>

            <div className="mt-10 flex items-center justify-center gap-5">
              <button
                disabled={page === 1}
                onClick={() => searchUsers(params.get("q") || "", page - 1)}
                className="border border-neutral-400 px-5 py-3 text-xs disabled:opacity-30"
              >
                Previous
              </button>

              <span className="text-xs">
                Page {page}
              </span>

              <button
                disabled={page * 12 >= Math.min(totalCount, 1000)}
                onClick={() => searchUsers(params.get("q") || "", page + 1)}
                className="border border-neutral-400 px-5 py-3 text-xs disabled:opacity-30"
              >
                Next
              </button>
            </div>
          </>
        )}

        {!loading && !error && developers.length === 0 && (
          <p className="mt-12 text-sm text-neutral-500">
            Search for a GitHub username to get started.
          </p>
        )}
      </div>
    </main>
  );
}
