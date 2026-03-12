import { RolesService } from '../services/roles.service';
import { CreateRoleDto, UpdateRoleDto } from '../dtos/role.dto';
export declare class RolesController {
    private readonly rolesService;
    constructor(rolesService: RolesService);
    create(createRoleDto: CreateRoleDto): Promise<import("../entities/role.entity").Role>;
    findAll(): Promise<import("../entities/role.entity").Role[]>;
    findOne(id: number): Promise<import("../entities/role.entity").Role>;
    update(id: number, updateRoleDto: UpdateRoleDto): Promise<import("../entities/role.entity").Role>;
    remove(id: number): Promise<import("../entities/role.entity").Role>;
}
