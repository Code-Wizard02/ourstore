import type { AuthRepository } from '../../domain/repositories/AuthRepository';
import type { RegisterUserDTO } from '../dtos/RegisterUserDTO';
import type { User } from '../../domain/entities/User';

export class RegisterUserUseCase {
    constructor(private authRepository: AuthRepository) { }

    async execute(data: RegisterUserDTO): Promise<User> {

        return await this.authRepository.register(data);
    }
}