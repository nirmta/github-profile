import { User } from '@/user/domain/user';
import { GetUserInputDTO } from '@/user/application/dtos/get-github-profile.in.dto';
import type { GithubService } from '@/user/application/services/github.service';
import { Inject, Injectable } from '@nestjs/common';
import { Token } from '@/user/application/consts/tokens.const';

@Injectable()
export class GetUserUseCase {
  constructor(
    @Inject(Token.GithubService)
    private readonly githubService: GithubService,
  ) {}

  public async execute({ userName }: GetUserInputDTO) {
    const foundGitHubProfile = await this.githubService.getProfileByUserName(userName);

    if (!foundGitHubProfile) return;

    const user = new User();
    user.setGithubProfile(foundGitHubProfile);

    return user;
  }
}
