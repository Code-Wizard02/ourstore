import type { User } from '../entities/User';
import type { RegisterUserDTO } from '../../application/dtos/RegisterUserDTO';

export interface AuthRepository {
    register(data: RegisterUserDTO): Promise<User>;
    login(email: string, password: string): Promise<User>;
    logout(): Promise<void>;
    getCurrentUser(): Promise<User | null>;
}