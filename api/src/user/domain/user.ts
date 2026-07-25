import { GithubProfile } from './github-profile';

export class User {
  githubProfile: GithubProfile | undefined;

  public setGithubProfile(githubProfile: GithubProfile) {
    this.githubProfile = githubProfile;
  }
}
