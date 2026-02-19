import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import * as userRepository from './user.repository';
import { LoginInput, RegisterInput } from './user.types';
import { AppError } from '../../utils/error';

export const register = async (input: RegisterInput) => {
  const existingUser = await userRepository.findUserByEmail(input.email);
  if (existingUser) {
    throw new AppError('User already exists', 400);
  }

  const hashedPassword = await bcrypt.hash(input.password, 12);
  const user = await userRepository.createUser({ ...input, password: hashedPassword });

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET as string, { expiresIn: '1d' });

  return { user: { id: user.id, email: user.email, name: user.name }, token };
};




export const login = async (input: LoginInput) => {
  const user = await userRepository.findUserByEmail(input.email);
  if (!user || !(await bcrypt.compare(input.password, user.password))) {
    throw new AppError('Incorrect email or password', 401);
  }

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET as string, { expiresIn: '1d' });

  return { user: { id: user.id, email: user.email, name: user.name }, token };
};

export const getProfile = async (userId: string) => {
  const user = await userRepository.findUserById(userId);
  if (!user) throw new AppError('User not found', 404);
  return user;
};
