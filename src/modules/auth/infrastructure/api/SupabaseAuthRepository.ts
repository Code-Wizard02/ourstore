import { supabase } from '../../../../core/config/supabaseClient';
import { UserSchema } from '../../domain/entities/User';
import type { AuthRepository } from '../../domain/repositories/AuthRepository';
import type { User } from '../../domain/entities/User';
import type { RegisterUserDTO } from '../../application/dtos/RegisterUserDTO';

export class SupabaseAuthRepository implements AuthRepository {

    async register(dto: RegisterUserDTO): Promise<User> {
        // 1. Llamada a Supabase Auth
        const { data, error } = await supabase.auth.signUp({
            email: dto.email,
            password: dto.password,
            options: {
                data: {
                    first_name: dto.firstName,
                    last_name: dto.lastName,
                    phone: dto.phone,
                }
            }
        });

        if (error) throw new Error(error.message);
        if (!data.user) throw new Error('User registration failed');

        return UserSchema.parse({
            id: data.user.id,
            email: data.user.email!,
            firstName: data.user.user_metadata.first_name,
            lastName: data.user.user_metadata.last_name,
            phone: data.user.user_metadata.phone,
            isActive: true,
            createdAt: new Date(data.user.created_at),
            updatedAt: new Date(data.user.updated_at || data.user.created_at),
        });
    }

    // ... login, logout y getCurrentUser se implementarían con la misma lógica de mapeo
    async login(email: string, password: string): Promise<User> {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) throw new Error(error.message);
        if (!data.user) throw new Error('Login failed: user not found');

        return UserSchema.parse({
            id: data.user.id,
            email: data.user.email!,
            firstName: data.user.user_metadata.first_name,
            lastName: data.user.user_metadata.last_name,
            phone: data.user.user_metadata.phone,
            isActive: true,
            createdAt: new Date(data.user.created_at),
            updatedAt: new Date(data.user.updated_at || data.user.created_at),
        });
    }

    async logout(): Promise<void> {
        const { error } = await supabase.auth.signOut();
        if (error) throw new Error(error.message);
    }

    async getCurrentUser(): Promise<User | null> {
        const { data, error } = await supabase.auth.getUser();
        if (error) throw new Error(error.message);
        if (!data.user) return null;

        return UserSchema.parse({
            id: data.user.id,
            email: data.user.email!,
            firstName: data.user.user_metadata.first_name,
            lastName: data.user.user_metadata.last_name,
            phone: data.user.user_metadata.phone,
            isActive: true,
            createdAt: new Date(data.user.created_at),
            updatedAt: new Date(data.user.updated_at || data.user.created_at),
        });
    }
}