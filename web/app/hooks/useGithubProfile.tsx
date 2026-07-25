import { useMutation, useQuery } from "@tanstack/react-query";
import { getGithubProfile } from "@/api/github";

export function useGithubProfile(userName: string) {
  const { data, isPending, isError, isSuccess, status } = useQuery({
    queryKey: ["githubProfile", userName],
    queryFn: () => getGithubProfile(userName),
    enabled: !!userName,
  });

  return {
    githubProfile: data?.data?.githubProfile,
    isLoading: isPending && !!userName,
    isFinished: isError || isSuccess,
  };
}
