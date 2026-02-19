import type { AuthRepository } from '../../domain/repositories/AuthRepository';
import type { LoginDTO } from '../dtos/LoginDTO';

export class LoginUseCase {
    constructor(private authRepository: AuthRepository) { }

    async execute(data: LoginDTO) {
        return await this.authRepository.login(data.email, data.password);
    }
}