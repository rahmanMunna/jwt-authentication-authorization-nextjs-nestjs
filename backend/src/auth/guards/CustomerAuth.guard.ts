/* eslint-disable prettier/prettier */
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Request } from "express";

export interface JwtPayload {
    sub: number;
    role: string;
    iat: number;
    exp: number;
}

@Injectable()
export class CustomerAuthGuard implements CanActivate {

    constructor(private readonly jwtService: JwtService) { }
    async canActivate(context: ExecutionContext): Promise<boolean> {
        // Guard logic would go here
        const req: Request = context.switchToHttp().getRequest();
        const token = req.cookies?.jwt;

        if (!token) {
            return false;
        }
        try {
            const data: JwtPayload = await this.jwtService.verifyAsync(token);

            if (data.role === 'customer') {
                return true;
            } else {
                throw new UnauthorizedException('Not an customer');
            }
        } catch (err) {
            throw new UnauthorizedException('Invalid token');
        }
    }
}