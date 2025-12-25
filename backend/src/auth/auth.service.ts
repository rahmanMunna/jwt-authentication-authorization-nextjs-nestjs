/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable prettier/prettier */

import { Injectable, UnauthorizedException } from "@nestjs/common";
import { UserService } from "src/user/user.service";
import { UserDTO } from "./dto/user.dto";
import { JwtService } from "@nestjs/jwt";

export type JwtPayload = {
    sub: number;
    role: string;
    iat: number;
    exp: number;
}

@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService, private readonly jwtService: JwtService) { }

    async signIn(dto: UserDTO) {
        const user = this.userService.findUserByEmail(dto.email);
        if (!user) throw new UnauthorizedException();

        const isMatch = user.password === dto.password;
        if (!isMatch) {
            throw new UnauthorizedException();
        }
        const payload = { sub: user.id, role: user.role };

        const token = await this.jwtService.signAsync(payload);

        return token;
    }

    async user(token): Promise<JwtPayload> {
        if (!token) {
            throw new UnauthorizedException();
        }
        const data: JwtPayload = await this.jwtService.verifyAsync(token);
        return data;
    }
}