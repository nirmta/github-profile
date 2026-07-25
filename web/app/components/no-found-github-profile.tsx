import Image from "next/image";

export default function NoFoundGithubProfile() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-[320px] rounded-2xl bg-white p-6 shadow-md text-center">
        <Image
          src="/github-cat.gif"
          alt="No profile found"
          width={200}
          height={40}
          className="m-auto"
        />

        <h2 className="mt-4 text-xl font-semibold text-gray-800">No profile found</h2>

        <p className="mt-2 text-sm text-gray-500">
          We couldn’t find a GitHub user with that username.
        </p>
      </div>
    </div>
  );
}
