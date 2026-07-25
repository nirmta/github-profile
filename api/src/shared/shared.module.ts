import { Module } from '@nestjs/common';
import { RequestService } from './services/request.service';

@Module({
  imports: [],
  providers: [RequestService],
  exports: [RequestService],
})
export class SharedModule {}
