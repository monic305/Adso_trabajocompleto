import { Role } from 'src/roles/entities/role.entity';
export declare class User {
    id: number;
    name: any;
    lastName: any;
    docType: any;
    docNumber: any;
    email: string;
    password: string;
    isActive: boolean;
    roles: Role[];
}
