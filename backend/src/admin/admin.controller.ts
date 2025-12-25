/* eslint-disable prettier/prettier */
import { Controller, Get, UseGuards } from "@nestjs/common";
import { AdminAuthGuard } from "src/auth/guards/Admin.guard";

@Controller('admin')
export class AdminController {

    @UseGuards(AdminAuthGuard)
    @Get('profile')
    getProfile(): object {
        return { message: 'Admin profile data' };
    }
}