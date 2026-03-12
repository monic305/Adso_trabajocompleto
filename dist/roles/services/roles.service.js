"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RolesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const role_entity_1 = require("../entities/role.entity");
const typeorm_2 = require("typeorm");
const modules_service_1 = require("../../modules/modules.service");
let RolesService = class RolesService {
    roleRepo;
    modulesService;
    constructor(roleRepo, modulesService) {
        this.roleRepo = roleRepo;
        this.modulesService = modulesService;
    }
    async create(createRoleDto) {
        const { moduleIds, ...rolesData } = createRoleDto;
        const modules = await this.modulesService.findByIds(moduleIds);
        const existingRole = await this.roleRepo.findOne({
            where: { name: createRoleDto.name },
        });
        if (existingRole) {
            throw new common_1.BadRequestException('Role name already exists');
        }
        const newRol = this.roleRepo.create({
            ...rolesData,
            modules,
        });
        const role = this.roleRepo.create(newRol);
        return this.roleRepo.save(role);
    }
    async findAll() {
        return this.roleRepo.find();
    }
    async findOne(id) {
        const role = await this.roleRepo.findOne({ where: { id } });
        if (!role) {
            throw new common_1.NotFoundException(`Role #${id} not found`);
        }
        return role;
    }
    async findByIds(roleIds) {
        const roles = await this.roleRepo.find({
            where: { id: (0, typeorm_2.In)(roleIds) },
        });
        return roles;
    }
    async update(id, updateRoleDto) {
        const role = await this.findOne(id);
        if (!role)
            throw new common_1.NotFoundException('Role not found');
        if (updateRoleDto.name) {
            const existingRole = await this.roleRepo.findOne({
                where: { name: updateRoleDto.name },
            });
            if (existingRole && existingRole.id !== id) {
                throw new common_1.BadRequestException('Role name already exists');
            }
        }
        if (updateRoleDto.moduleIds) {
            const modules = await this.modulesService.findByIds(updateRoleDto.moduleIds);
            if (modules.length !== updateRoleDto.moduleIds.length) {
                throw new common_1.NotFoundException('Some modules were not found');
            }
            role.modules = modules;
        }
        this.roleRepo.merge(role, updateRoleDto);
        return this.roleRepo.save(role);
    }
    async remove(id) {
        const role = await this.roleRepo.findOne({
            where: { id },
            relations: ['users'],
        });
        if (!role) {
            throw new common_1.NotFoundException(`Role #${id} not found`);
        }
        if (role.users && role.users.length > 0) {
            throw new common_1.BadRequestException(`No se puede eliminar el rol: hay ${role.users.length} usuario(s) asignados a él.`);
        }
        return await this.roleRepo.remove(role);
    }
};
exports.RolesService = RolesService;
exports.RolesService = RolesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(role_entity_1.Role)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        modules_service_1.ModulesService])
], RolesService);
//# sourceMappingURL=roles.service.js.map