/* eslint-disable prettier/prettier */

import { Module } from "@nestjs/common";
import { AdminController } from "./admin.controller";
import { AuthModule } from "src/auth/auth.module";
import { AdminAuthGuard } from "src/auth/guards/Admin.guard";

@Module({
    imports: [AuthModule],
    controllers: [AdminController],
    providers: [AdminAuthGuard],
})
export class AdminModule {}