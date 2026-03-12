export declare class CreateRoleDto {
    readonly name: string;
    readonly description: string;
    moduleIds: number[];
}
declare const UpdateRoleDto_base: import("@nestjs/common").Type<Partial<CreateRoleDto>>;
export declare class UpdateRoleDto extends UpdateRoleDto_base {
}
export {};
