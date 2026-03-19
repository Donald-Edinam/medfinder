import { User } from '../types';

export interface StoredUser extends User {
  password: string;
}

export const users: StoredUser[] = [
  { email: 'test@user.com', password: '123456', role: 'user' },
  { email: 'admin@medifinder.com', password: 'admin123', role: 'admin' },
];
