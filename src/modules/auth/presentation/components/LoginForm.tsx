import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLogin } from '../hooks/useLogin';
import { loginSchema } from '../../application/dtos/LoginDTO';
import type { LoginDTO } from '../../application/dtos/LoginDTO';

export const LoginForm = () => {
    const { login, isLoading, error: apiError } = useLogin();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginDTO>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginDTO) => {
        await login(data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="login-form">
            <h2>Iniciar Sesión</h2>

            {apiError && <p className="error-message">{apiError}</p>}

            <input {...register('email')} placeholder="Correo electrónico" />
            {errors.email && <span>{errors.email.message}</span>}

            <input type="password" {...register('password')} placeholder="Contraseña" />
            {errors.password && <span>{errors.password.message}</span>}

            <button type="submit" disabled={isLoading}>
                {isLoading ? 'Iniciando sesión...' : 'Iniciar sesión'}
            </button>
        </form>
    );
};