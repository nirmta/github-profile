import { ENV } from "@/config/env";
import { UserRequestResponse } from "@/types/response";

export async function getGithubProfile(userName: string): Promise<UserRequestResponse> {
  const res = await fetch(`${ENV.API}/user/${userName}`);
  return await res.json();
}
