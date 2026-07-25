import { User } from '@/user/domain/user';

export interface GetUserOutputDTO {
  data: User | null;
}
