/* eslint-disable prettier/prettier */
import { Controller, Get, UseGuards } from "@nestjs/common";
import { CustomerAuthGuard } from "src/auth/guards/CustomerAuth.guard";

@Controller('customer')
export class CustomerController {

    @UseGuards(CustomerAuthGuard)
    @Get('profile')
    getProfile(): object {
        return { message: 'Customer profile data' };
    }
}