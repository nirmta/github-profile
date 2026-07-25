import type { Response } from 'express';
import { Controller, Get, Param, Res } from '@nestjs/common';
import { GetUserUseCase } from '@/user/application/use-cases/get-user.use-case';
import { GetUserOutputDTO } from '@/user/interface/dtos/get-user.output.dto';

@Controller('user')
export class UserController {
  constructor(private readonly getUserUseCase: GetUserUseCase) {}

  @Get(':username')
  public async getUser(@Param('username') username: string, @Res() res: Response) {
    const getUserOutputDTO: GetUserOutputDTO = {
      data: null,
    };

    const foundUser = await this.getUserUseCase.execute({ userName: username });
    if (!foundUser) return res.status(404).json(getUserOutputDTO);

    getUserOutputDTO.data = foundUser;
    return res.status(200).json(getUserOutputDTO);
  }
}
