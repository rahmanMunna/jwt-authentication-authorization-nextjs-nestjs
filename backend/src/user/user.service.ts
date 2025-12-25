/* eslint-disable prettier/prettier */

import { UnauthorizedException } from "@nestjs/common";
import { Injectable } from "@nestjs/common/decorators/core/injectable.decorator";

export type User = {
    id: number,
    email: string,
    password: string,
    role: string,
}

@Injectable()
export class UserService {
    private readonly users: User[] = [
        {
            id: 1,
            email: 'a@gmail.com',
            password: '1234',
            role: 'admin'
        },
        {
            id: 2,
            email: 'b@gmail.com',
            password: '1234',
            role: 'admin'
        },
        {
            id: 3,
            email: 'c@gmail.com',
            password: '1234',
            role: 'customer'
        },
        {
            id: 4,
            email: 'd@gmail.com',
            password: '1234',
            role: 'customer'
        },


    ]

    findUserByEmail(email: string): User {
        const user = this.users.find(user => user.email === email);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials')
        }
        return user;

    }
} 