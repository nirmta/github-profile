import { Module } from '@nestjs/common';
import { SharedModule } from '@/shared/shared.module';
import { UserController } from './interface/controllers/user.controller';
import { GetUserUseCase } from './application/use-cases/get-user.use-case';
import { GithubService } from './infrastructure/services/github.service';
import { Token } from './application/consts/tokens.const';

@Module({
  imports: [SharedModule],
  controllers: [UserController],
  providers: [
    GetUserUseCase,
    {
      provide: Token.GithubService,
      useClass: GithubService,
    },
  ],
})
export class UserModule {}
