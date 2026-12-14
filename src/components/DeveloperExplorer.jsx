
import React, { useCallback, useState } from "react";
import GitHubSearch from "./GitHubSearch";
import DeveloperCard from "./DeveloperCard";
import Loader from "./Loader";
import "./DeveloperExplorer.css";

export default function DeveloperExplorer() {
  const [developer, setDeveloper] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [lastUsername, setLastUsername] = useState("");

  const searchDeveloper = useCallback(async (username) => {
    const cleanUsername = username.trim();

    if (!cleanUsername) {
      setError("Please enter a GitHub username.");
      setDeveloper(null);
      setSearched(true);
      return;
    }

    setLastUsername(cleanUsername);
    setLoading(true);
    setError("");
    setDeveloper(null);
    setSearched(true);

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(cleanUsername)}`,
        {
          headers: {
            Accept: "application/vnd.github+json"
          }
        }
      );

      if (response.status === 404) {
        throw new Error(
          "No GitHub user found with that username. Check the spelling and try again."
        );
      }

      if (response.status === 403) {
        throw new Error(
          "GitHub API rate limit reached. Please wait a little and try again."
        );
      }

      if (!response.ok) {
        throw new Error(
          "Unable to fetch the profile right now. Please try again."
        );
      }

      const data = await response.json();

      setDeveloper(data);

    } catch (requestError) {
      setError(
        requestError.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const clearSearch = () => {
    setDeveloper(null);
    setError("");
    setSearched(false);
    setLastUsername("");
  };

  return (
    <section className="lx-developer-explorer">

      <div className="lx-developer-explorer-heading">
        <span className="lx-eyebrow">
          CONNECT WITH DEVELOPERS
        </span>

        <h2>GitHub Developer Explorer</h2>

        <p>
          Discover developers and explore their public GitHub profiles.
        </p>
      </div>

      <GitHubSearch
        onSearch={searchDeveloper}
        loading={loading}
      />

      <div className="lx-developer-result">

        {loading && (
          <Loader label="Fetching GitHub profile..." />
        )}

        {!loading && error && (
          <div className="lx-github-message lx-github-error">

            <strong>Profile not available</strong>

            <p>{error}</p>

            <div className="lx-github-error-actions">

              <button
                type="button"
                onClick={() => searchDeveloper(lastUsername)}
                disabled={!lastUsername}
              >
                Try again
              </button>

              <button
                type="button"
                onClick={clearSearch}
              >
                Dismiss
              </button>

            </div>
          </div>
        )}

        {!loading && !error && developer && (
          <DeveloperCard developer={developer} />
        )}

        {!loading && !error && !developer && !searched && (
          <div className="lx-github-message">
            <span>⌕</span>

            <strong>Search for a developer</strong>

            <p>
              Enter a GitHub username above to view public profile details.
            </p>
          </div>
        )}

        {!loading && !error && !developer && searched && (
          <div className="lx-github-message">

            <strong>No profile to display</strong>

            <p>
              Search another GitHub username to continue exploring.
            </p>

          </div>
        )}

      </div>
    </section>
  );
}
