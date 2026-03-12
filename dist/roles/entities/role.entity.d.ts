import { ModuleEntity } from '../../modules/entities/module.entity';
import { User } from '../../users/entities/user.entity';
export declare class Role {
    id: number;
    name: any;
    description: any;
    users: User[];
    modules: ModuleEntity[];
}
