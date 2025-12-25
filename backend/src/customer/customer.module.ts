/* eslint-disable prettier/prettier */

import { Module } from "@nestjs/common";
import { CustomerController } from "./customer.controller";
import { AuthModule } from "src/auth/auth.module";

@Module({
    imports: [AuthModule],
    controllers: [CustomerController],
    providers: [],
})
export class CustomerModule { }