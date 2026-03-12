import { ModulesService } from './modules.service';
import { CreateModuleDto } from './dtos/create-module.dto';
export declare class ModulesController {
    private readonly modulesService;
    constructor(modulesService: ModulesService);
    create(dto: CreateModuleDto): Promise<import("./entities/module.entity").ModuleEntity>;
    findAll(): Promise<import("./entities/module.entity").ModuleEntity[]>;
}
