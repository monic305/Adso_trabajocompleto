import { LoginDto } from '../dtos/login.dto';
import { AuthService } from '../services/auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(body: LoginDto): Promise<{
        access_token: string;
        user: import("../../users/interfaces/user").UserModel;
    }>;
}
