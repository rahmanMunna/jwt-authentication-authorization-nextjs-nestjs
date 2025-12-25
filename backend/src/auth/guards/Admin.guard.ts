/* eslint-disable prettier/prettier */
import { CanActivate, ExecutionContext, UnauthorizedException, Injectable } from "@nestjs/common";
import { Request } from "express";
import { AuthService } from "../auth.service";

export type JwtPayload = {
    sub: number;
    role: string;
    iat: number;
    exp: number;
}

@Injectable()
export class AdminAuthGuard implements CanActivate {

    constructor(private readonly authService: AuthService) { }
    async canActivate(context: ExecutionContext): Promise<boolean> {
        // Guard logic would go here
        const req: Request = context.switchToHttp().getRequest();
        const token = req.cookies['jwt'];

        if (!token) {
            return false;
        }
        try {
            const data: JwtPayload = await this.authService.user(token);

            if (data.role === 'admin') {
                return true;
            } else {
                throw new UnauthorizedException('Not an admin');
            }
        } catch (err) {
            throw new UnauthorizedException('Invalid token');
        }
    }
}