import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRegister } from '../hooks/useRegister';
import { registerUserSchema } from '../../application/dtos/RegisterUserDTO';
import type { RegisterUserDTO } from '../../application/dtos/RegisterUserDTO';

export const RegisterForm = () => {
    const { registerUser, isLoading, error: apiError } = useRegister();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterUserDTO>({
        resolver: zodResolver(registerUserSchema), // Conexión mágica con Zod
    });

    const onSubmit = async (data: RegisterUserDTO) => {
        await registerUser(data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="register-form">
            <h2>Crear Cuenta</h2>

            {apiError && <p className="error-message">{apiError}</p>}

            <input {...register('firstName')} placeholder="Nombre" />
            {errors.firstName && <span>{errors.firstName.message}</span>}

            <input {...register('lastName')} placeholder="Apellido" />
            {errors.lastName && <span>{errors.lastName.message}</span>}

            <input {...register('email')} placeholder="Correo electrónico" />
            {errors.email && <span>{errors.email.message}</span>}

            <input {...register('phone')} placeholder="Teléfono (Opcional)" />
            {errors.phone && <span>{errors.phone.message}</span>}

            <input type="password" {...register('password')} placeholder="Contraseña" />
            {errors.password && <span>{errors.password.message}</span>}

            <input type="password" {...register('confirmPassword')} placeholder="Confirmar Contraseña" />
            {errors.confirmPassword && <span>{errors.confirmPassword.message}</span>}

            <button type="submit" disabled={isLoading}>
                {isLoading ? 'Registrando...' : 'Registrarse'}
            </button>
        </form>
    );
};