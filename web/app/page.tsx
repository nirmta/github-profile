"use client";

import { useGithubProfile } from "./hooks/useGithubProfile";
import { use } from "react";
import NoFoundGithubProfile from "./components/no-found-github-profile";
import { Loader } from "./components/loader";
import { GithubProfile } from "./components/github-profile";

export default function Home({ searchParams }: { searchParams: Promise<{ username?: string }> }) {
  const params = use(searchParams);
  const { githubProfile, isLoading, isFinished } = useGithubProfile(params.username || "");

  return (
    <main
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {isLoading && <Loader />}

      {isFinished && githubProfile && <GithubProfile profile={githubProfile} />}

      {!isLoading && !githubProfile && <NoFoundGithubProfile />}
    </main>
  );
}
