import { Injectable } from '@nestjs/common';
import { RequestService } from '@/shared/services/request.service';
import { GithubProfileRaw } from '@/user/infrastructure/types/github.type';
import { GithubMapper } from '@/user/infrastructure/mappers/github.mapper';

@Injectable()
export class GithubService {
  constructor(private readonly requestService: RequestService) {}

  public async getProfileByUserName(userName: string) {
    const foundGitupProfile = await this.requestService.execute<GithubProfileRaw>({
      url: `https://api.github.com/users/${userName}`,
    });

    const profile = foundGitupProfile.data;
    if (!profile) return;

    const githubProfile = GithubMapper.fromProfileRawToEntity(profile);
    return githubProfile;
  }
}
