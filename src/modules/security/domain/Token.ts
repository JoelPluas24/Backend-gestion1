import { User } from '../../user/domain/User';

export class Token {
  token: string;

  user: User;

  constructor(data: Partial<Token>) {
    if (data) {
      Object.assign(this, data);
    }
  }
}
