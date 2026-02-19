import { useState } from 'react';
import { SupabaseAuthRepository } from '../../infrastructure/api/SupabaseAuthRepository';
import { RegisterUserUseCase } from '../../application/useCases/RegisterUserUseCase';
import type { RegisterUserDTO } from '../../application/dtos/RegisterUserDTO';

export const useRegister = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const repository = new SupabaseAuthRepository();
    const registerUseCase = new RegisterUserUseCase(repository);

    const registerUser = async (data: RegisterUserDTO) => {
        setIsLoading(true);
        setError(null);
        try {
            const user = await registerUseCase.execute(data);
            console.log('User registered successfully:', user);
            return user;
        } catch (err: any) {
            setError(err.message || 'Unknown error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    return { registerUser, isLoading, error };
};