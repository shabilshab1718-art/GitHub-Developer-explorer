
import {
  createContext,
  useContext,
  useState,
} from "react";

import {
  searchDevelopers,
  getDeveloper,
} from "../services/githubAPI";

const DeveloperContext = createContext(null);

export function DeveloperProvider({ children }) {
  const [developers, setDevelopers] = useState([]);
  const [selectedDeveloper, setSelectedDeveloper] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);

  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    return JSON.parse(localStorage.getItem("recentlyViewed")) || [];
  });

  const [recentSearches, setRecentSearches] = useState(() => {
    return JSON.parse(localStorage.getItem("recentSearches")) || [];
  });

  const searchUsers = async (username, currentPage = 1) => {
    if (!username.trim()) {
      setError("Please enter a GitHub username");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await searchDevelopers(username, currentPage);

      setDevelopers(data.items || []);
      setTotalCount(data.total_count || 0);
      setPage(currentPage);

      const updated = [
        username,
        ...recentSearches.filter(
          (item) => item !== username
        ),
      ].slice(0, 10);

      setRecentSearches(updated);
      localStorage.setItem(
        "recentSearches",
        JSON.stringify(updated)
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to search developers"
      );
    } finally {
      setLoading(false);
    }
  };

  const viewDeveloper = async (username) => {
    try {
      setLoading(true);
      setError("");

      const data = await getDeveloper(username);

      setSelectedDeveloper(data);

      const updated = [
        data,
        ...recentlyViewed.filter(
          (item) => item.login !== data.login
        ),
      ].slice(0, 8);

      setRecentlyViewed(updated);

      localStorage.setItem(
        "recentlyViewed",
        JSON.stringify(updated)
      );

      return data;
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load profile"
      );

      return null;
    } finally {
      setLoading(false);
    }
  };

  return (
    <DeveloperContext.Provider
      value={{
        developers,
        selectedDeveloper,
        loading,
        error,
        totalCount,
        page,
        recentlyViewed,
        recentSearches,
        searchUsers,
        viewDeveloper,
        setSelectedDeveloper,
      }}
    >
      {children}
    </DeveloperContext.Provider>
  );
}

export function useDevelopers() {
  const context = useContext(DeveloperContext);

  if (!context) {
    throw new Error(
      "useDevelopers must be inside DeveloperProvider"
    );
  }

  return context;
}
