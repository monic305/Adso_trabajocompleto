import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { CreateUserDto, UpdateUserDto } from 'src/users/dtos/user.dto';
import { RolesService } from 'src/roles/services/roles.service';
export declare class UsersService {
    private userRepo;
    private rolesService;
    users: User[];
    constructor(userRepo: Repository<User>, rolesService: RolesService);
    findAll(): Promise<User[]>;
    findByEmail(email: string): Promise<User>;
    findOne(userId: number): Promise<User>;
    create(createUserDto: CreateUserDto): Promise<User>;
    updateUser(id: number, updateUserDto: UpdateUserDto): Promise<User>;
    deleteUser(idUser: number): Promise<import("typeorm").DeleteResult>;
}
