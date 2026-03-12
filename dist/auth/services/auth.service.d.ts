import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/services/users/users.service';
import { UserModel } from '../../users/interfaces/user';
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    validateUser(email: string, password: string): Promise<{
        id: number;
        name: any;
        lastName: any;
        docType: any;
        docNumber: any;
        email: string;
        isActive: boolean;
        roles: import("../../roles/entities/role.entity").Role[];
    }>;
    login(user: UserModel): Promise<{
        access_token: string;
        user: UserModel;
    }>;
}
