
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, Building2, Users, BookOpen, ExternalLink } from "lucide-react";

import { useDevelopers } from "../context/DeveloperContext";
import { useFavorites } from "../context/FavoritesContext";
import { getRepositories } from "../services/githubAPI";

export default function DeveloperProfile() {
  const { username } = useParams();

  const { viewDeveloper, loading, error } = useDevelopers();
  const { toggleFavorite, isFavorite } = useFavorites();

  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      const data = await viewDeveloper(username);

      if (!active || !data) return;

      setProfile(data);

      try {
        const repositories = await getRepositories(username);

        if (active) {
          setRepos(repositories);
        }
      } catch {
        if (active) setRepos([]);
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, [username]);

  if (loading && !profile) {
    return <div className="p-12 text-center">Loading profile...</div>;
  }

  if (error && !profile) {
    return <div className="p-12 text-center text-red-600">{error}</div>;
  }

  if (!profile) return null;

  return (
    <main className="min-h-screen bg-[#eaeaea] px-5 py-12 md:px-10">
      <div className="mx-auto max-w-6xl">

        <div className="border border-neutral-300 bg-white p-6 sm:p-10">
          <div className="flex flex-col gap-8 sm:flex-row">

            <img
              src={profile.avatar_url}
              alt={profile.login}
              className="h-36 w-36 rounded-full object-cover"
            />

            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold">
                    {profile.name || profile.login}
                  </h1>

                  <p className="mt-2 text-sm text-neutral-500">
                    @{profile.login}
                  </p>
                </div>

                <button
                  onClick={() => toggleFavorite(profile)}
                  className="border border-neutral-300 px-4 py-3 text-xs hover:border-black"
                >
                  {isFavorite(profile.id)
                    ? "Remove Favorite"
                    : "Add Favorite"}
                </button>
              </div>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-neutral-600">
                {profile.bio || "No bio available."}
              </p>

              <div className="mt-6 flex flex-wrap gap-5 text-xs text-neutral-500">
                {profile.location && (
                  <span className="flex items-center gap-2">
                    <MapPin size={15} /> {profile.location}
                  </span>
                )}

                {profile.company && (
                  <span className="flex items-center gap-2">
                    <Building2 size={15} /> {profile.company}
                  </span>
                )}
              </div>

              <div className="mt-7 flex flex-wrap gap-7">
                <div>
                  <strong className="text-xl">{profile.followers}</strong>
                  <p className="text-xs text-neutral-500">Followers</p>
                </div>

                <div>
                  <strong className="text-xl">{profile.following}</strong>
                  <p className="text-xs text-neutral-500">Following</p>
                </div>

                <div>
                  <strong className="text-xl">{profile.public_repos}</strong>
                  <p className="text-xs text-neutral-500">Repositories</p>
                </div>

                <div>
                  <strong className="text-xl">{profile.public_gists}</strong>
                  <p className="text-xs text-neutral-500">Gists</p>
                </div>
              </div>

              <a
                href={profile.html_url}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 bg-black px-5 py-3 text-xs text-white hover:bg-neutral-700"
              >
                Visit GitHub <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="mb-5 mt-12 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Public Repositories</h2>
          <span className="text-xs text-neutral-500">
            {repos.length} loaded
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {repos.map((repo) => (
            <div
              key={repo.id}
              className="border border-neutral-300 bg-white p-5"
            >
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="font-bold hover:underline"
              >
                {repo.name}
              </a>

              <p className="mt-3 min-h-10 text-xs leading-6 text-neutral-500">
                {repo.description || "No description available."}
              </p>

              <div className="mt-5 flex flex-wrap gap-5 text-xs text-neutral-500">
                <span>{repo.language || "Unknown"}</span>
                <span>★ {repo.stargazers_count}</span>
                <span>Forks {repo.forks_count}</span>
                <span>
                  Created {new Date(repo.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
