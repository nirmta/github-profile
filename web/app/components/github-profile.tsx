import { GithubProfile as GithubProfileI } from "@/types/github-profile";
import Image from "next/image";

interface GithubProfileProps {
  profile: GithubProfileI;
}

export function GithubProfile({ profile }: GithubProfileProps) {
  return (
    <div>
      <Image
        src={profile.avatarUrl}
        alt="Github profile avatar"
        width={300}
        height={60}
        priority
        style={{ borderRadius: 6 }}
      />

      <h2 className="mt-4 text-xl font-semibold">{profile.name}</h2>

      <p className="text-sm text-gray-500">@{profile.login}</p>

      <p className="mt-3 text-gray-700">{profile.bio}</p>

      <div className="mt-4 flex justify-between text-sm text-gray-600">
        <span>
          <strong>{profile.publicRepos}</strong> Repos
        </span>
        <span>
          <strong>{profile.followers}</strong> Followers
        </span>
        <span>
          <strong>{profile.following}</strong> Following
        </span>
      </div>

      <a
        href={profile.profileUrl}
        target="_blank"
        className="mt-5 inline-block rounded-lg bg-black px-4 py-2 text-sm text-white hover:bg-gray-800"
      >
        View Profile
      </a>
    </div>
  );
}
