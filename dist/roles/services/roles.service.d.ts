import { Role } from '../entities/role.entity';
import { Repository } from 'typeorm';
import { CreateRoleDto, UpdateRoleDto } from '../dtos/role.dto';
import { ModulesService } from '../../modules/modules.service';
export declare class RolesService {
    private roleRepo;
    private modulesService;
    constructor(roleRepo: Repository<Role>, modulesService: ModulesService);
    create(createRoleDto: CreateRoleDto): Promise<Role>;
    findAll(): Promise<Role[]>;
    findOne(id: number): Promise<Role>;
    findByIds(roleIds: number[]): Promise<Role[]>;
    update(id: number, updateRoleDto: UpdateRoleDto): Promise<Role>;
    remove(id: number): Promise<Role>;
}
