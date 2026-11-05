import { Injectable, UnauthorizedException } from '@nestjs/common';
import { registerdto } from './dto/register.dto.js';
import { UsersService } from '../user/user.service.js';
import { logindto } from './dto/login.dto.js';
import { forgotpassworddto } from './dto/forgotpassword_dto.js';
import { randomUUID } from 'crypto';
import { resetpassworddto } from './dto/resetpassword.dto.js';
import { User } from '../user/entities/users-entity.js';

@Injectable()
export class AuthService {

    constructor(private readonly userservice: UsersService) { }

    async register(registerdto: registerdto) {
        if (registerdto.password !== registerdto.confirmPassword) {
            throw new Error('Password dan confirm password tidak sama');
        }

        // Tambahkan await agar query database terselesaikan
        const existinguser = await this.userservice.findByEmail(registerdto.email);

        if (existinguser) {
            throw new Error('Email sudah digunakan');
        }

        return await this.userservice.newUser({
            nama: registerdto.nama,
            email: registerdto.email,
            password: registerdto.password,
        });
    }

    async login(logindto: logindto) {
        const user = await this.userservice.findByEmail(logindto.email);

        if (!user) {
            throw new UnauthorizedException('Email atau password salah');
        }

        if (user.password !== logindto.password) {
            throw new UnauthorizedException('Email atau password salah');
        }

        return {
            message: 'Login berhasil',
            user: {
                id: user.id,
                nama: user.nama,
                email: user.email,
            },
        };
    }

    private resetTokens: {
        email: string;
        token: string;
    }[] = [];

    async forgotPassword(forgotpassworddto: forgotpassworddto) {
        const user = await this.userservice.findByEmail(forgotpassworddto.email);

        if (!user) {
            throw new UnauthorizedException('Email tidak ditemukan');
        }

        const token = randomUUID();

        this.resetTokens.push({
            email: user.email,
            token: token,
        });

        return {
            message: 'Token reset password berhasil dibuat',
            token: token,
        };
    }

    async resetPassword(resetpassworddto: resetpassworddto) {
        if (resetpassworddto.newPassword !== resetpassworddto.confirmPassword) {
            throw new Error('Password dan confirm password tidak sama');
        }

        const tokenData = this.resetTokens.find(
            item => item.token === resetpassworddto.token
        );

        if (!tokenData) {
            throw new UnauthorizedException('Token tidak valid');
        }

        const user = await this.userservice.findByEmail(tokenData.email);

        if (!user) {
            throw new UnauthorizedException('User tidak ditemukan');
        }

        await this.userservice.updatePassword(
            user.id,
            resetpassworddto.newPassword
        );

        this.resetTokens = this.resetTokens.filter(
            item => item.token !== resetpassworddto.token
        );

        return {
            message: 'Password berhasil direset',
        };
    }
}