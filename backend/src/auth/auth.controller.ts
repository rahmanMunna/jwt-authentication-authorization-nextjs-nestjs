/* eslint-disable prettier/prettier */

import { Body, Controller, Get, Post, Req, Res, UnauthorizedException, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { UserDTO } from "./dto/user.dto";
import * as Express from 'express';
import { AuthGuard } from "./guards/auth.guard";

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('signin')
    async signIn(@Body() dto: UserDTO, @Res({ passthrough: true }) res: Express.Response) {
        const token = await this.authService.signIn(dto);
        // set in httpOnly cookie
        res.cookie('jwt', token, {
            httpOnly: true,
            secure: false, // "true" for production only
            sameSite: 'lax',
            path: '/',
        })
        return token;
    }

    @UseGuards(AuthGuard)
    @Get('user')
    user(@Req() req: Express.Request) {
        try {
            const token = req.cookies['jwt'];
            const data = this.authService.user(token);
            return data;
        }
        catch (ex) {
            throw new UnauthorizedException(ex);
        }
    }

    @Post('logout')
    logout(@Res({ passthrough: true }) res: Express.Response) {
        res.clearCookie('jwt', {
            httpOnly: true,
            secure: false, // "true" for production only
            sameSite: 'lax',
            path: '/',
        });
        return { message: 'Logged out successfully' };
    }

}