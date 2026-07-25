import { GithubProfile } from '@/user/domain/github-profile';
import { GithubProfileRaw } from '@/user/infrastructure/types/github.type';

export class GithubMapper {
  static fromProfileRawToEntity(raw: GithubProfileRaw) {
    return new GithubProfile({
      id: raw.id,
      login: raw.login,
      name: raw.name,
      avatarUrl: raw.avatar_url,
      bio: raw.bio,
      publicRepos: raw.public_repos,
      followers: raw.followers,
      following: raw.following,
      profileUrl: raw.html_url,
    });
  }
}
