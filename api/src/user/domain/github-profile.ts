export class GithubProfile {
  public id: number;
  public login: string;
  public name: string | null;
  public avatarUrl: string;
  public bio: string | null;

  public publicRepos: number;
  public followers: number;
  public following: number;

  public profileUrl: string;

  constructor(params: {
    id: number;
    login: string;
    name: string | null;
    avatarUrl: string;
    bio: string | null;
    publicRepos: number;
    followers: number;
    following: number;
    profileUrl: string;
  }) {
    this.id = params.id;
    this.login = params.login;
    this.name = params.name;
    this.avatarUrl = params.avatarUrl;
    this.bio = params.bio;
    this.publicRepos = params.publicRepos;
    this.followers = params.followers;
    this.following = params.following;
    this.profileUrl = params.profileUrl;
  }
}
