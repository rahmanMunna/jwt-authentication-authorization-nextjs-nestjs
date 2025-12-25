/* eslint-disable prettier/prettier */
import { CanActivate, ExecutionContext } from "@nestjs/common";
import {Request} from "express";

export class AuthGuard implements CanActivate {

    // canActivate method return true or false
    // true -> allow access
    // false -> deny access
    canActivate(context: ExecutionContext): boolean {
        // Guard logic would go here
        const req: Request = context.switchToHttp().getRequest();
        const token = req.cookies?.jwt;

        if (!token) {
            return false;
        }
        return true;
    }
}