import { GithubProfile } from '@/user/domain/github-profile';

export interface GithubService {
  getProfileByUserName(profileName: string): Promise<undefined | GithubProfile>;
}
