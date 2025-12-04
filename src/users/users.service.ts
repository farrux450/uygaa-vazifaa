import { Injectable } from '@nestjs/common';

export interface IUser {
  _id: any;
  id: number;
  email: string;
  password: string;
}

@Injectable()
export class UsersService {
  private users: IUser[] = [];
  private id = 1;

  findByEmail(email: string): IUser | undefined {
    return this.users.find(u => u.email === email);
  }

  findById(id: number): IUser | undefined {
    return this.users.find(u => u.id === id);
  }

  create(data: { email: string; password: string }): IUser {
    const newUser: IUser = {
      id: this.id++,
      email: data.email,
      password: data.password,
      _id: undefined
    };

    this.users.push(newUser);
    return newUser;
  }
}
