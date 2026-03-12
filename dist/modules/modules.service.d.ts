import { ModuleEntity } from './entities/module.entity';
import { Repository } from 'typeorm';
import { CreateModuleDto } from './dtos/create-module.dto';
export declare class ModulesService {
    private moduleRepository;
    constructor(moduleRepository: Repository<ModuleEntity>);
    findByIds(ids: number[]): Promise<ModuleEntity[]>;
    create(dto: CreateModuleDto): Promise<ModuleEntity>;
    findAll(): Promise<ModuleEntity[]>;
}
