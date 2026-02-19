import { useState } from 'react';
import { SupabaseAuthRepository } from '../../infrastructure/api/SupabaseAuthRepository';
import { LoginUseCase } from '../../application/useCases/LoginUseCase';
import type { LoginDTO } from '../../application/dtos/LoginDTO';

export const useLogin = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loginUseCase = new LoginUseCase(new SupabaseAuthRepository());

    const login = async (data: LoginDTO) => {
        setIsLoading(true);
        setError(null);
        try {
            const user = await loginUseCase.execute(data);
            console.log('User logged in:', user);
            return user;
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return { login, isLoading, error };
};