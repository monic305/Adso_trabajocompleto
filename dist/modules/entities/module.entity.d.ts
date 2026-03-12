import { Role } from 'src/roles/entities/role.entity';
export declare class ModuleEntity {
    id: number;
    name: string;
    description: string;
    roles: Role[];
}
