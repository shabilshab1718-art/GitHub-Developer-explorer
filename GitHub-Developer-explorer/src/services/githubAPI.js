
import axios from "axios";

// GitHub API instance
const githubAPI = axios.create({
  baseURL: "https://api.github.com",
  timeout: 15000,
  headers: {
    Accept: "application/vnd.github+json",
  },
});

// Handle API errors
const handleAPIError = (error, action) => {
  if (error.response) {
    const status = error.response.status;
    const message = error.response.data?.message;

    if (status === 403) {
      throw new Error(
        message?.includes("rate limit")
          ? "GitHub API rate limit exceeded. Try again later."
          : `GitHub access denied: ${message || "Permission denied"}`
      );
    }

    if (status === 404) {
      throw new Error("GitHub user or resource not found.");
    }

    throw new Error(
      `${action} failed: ${message || error.message}`
    );
  }

  if (error.code === "ECONNABORTED") {
    throw new Error("Request timed out. Please try again.");
  }

  throw new Error(
    "Network error. Check your internet connection."
  );
};

// 1. Search developers
export const searchDevelopers = async (username, page = 1) => {
  try {
    const response = await githubAPI.get("/search/users", {
      params: {
        q: username,
        page,
        per_page: 12,
      },
    });

    return response.data;
  } catch (error) {
    handleAPIError(error, "Developer search");
  }
};

// 2. Get developer profile
export const getDeveloper = async (username) => {
  try {
    const response = await githubAPI.get(
      `/users/${encodeURIComponent(username)}`
    );

    return response.data;
  } catch (error) {
    handleAPIError(error, "Developer profile");
  }
};

// 3. Get repositories
export const getRepositories = async (username) => {
  try {
    const response = await githubAPI.get(
      `/users/${encodeURIComponent(username)}/repos`,
      {
        params: {
          per_page: 100,
          sort: "updated",
        },
      }
    );

    return response.data;
  } catch (error) {
    handleAPIError(error, "Repositories");
  }
};

// 4. Get followers
export const getFollowers = async (username) => {
  try {
    const response = await githubAPI.get(
      `/users/${encodeURIComponent(username)}/followers`,
      {
        params: {
          per_page: 100,
        },
      }
    );

    return response.data;
  } catch (error) {
    handleAPIError(error, "Followers");
  }
};

// 5. Get following
export const getFollowing = async (username) => {
  try {
    const response = await githubAPI.get(
      `/users/${encodeURIComponent(username)}/following`,
      {
        params: {
          per_page: 100,
        },
      }
    );

    return response.data;
  } catch (error) {
    handleAPIError(error, "Following");
  }
};

// 6. Get repository details
export const getRepositoryDetails = async (owner, repo) => {
  try {
    const response = await githubAPI.get(
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`
    );

    return response.data;
  } catch (error) {
    handleAPIError(error, "Repository details");
  }
};

// 7. Get repository languages
export const getRepositoryLanguages = async (owner, repo) => {
  try {
    const response = await githubAPI.get(
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/languages`
    );

    return response.data;
  } catch (error) {
    handleAPIError(error, "Repository languages");
  }
};

export default githubAPI;
