declare const _default: (() => {
    dataBase: {
        name: string | undefined;
        port: number;
        user: string | undefined;
        password: string | undefined;
        host: string | undefined;
    };
    jwt: {
        secret: string | undefined;
        expiresIn: number;
    };
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    dataBase: {
        name: string | undefined;
        port: number;
        user: string | undefined;
        password: string | undefined;
        host: string | undefined;
    };
    jwt: {
        secret: string | undefined;
        expiresIn: number;
    };
}>;
export default _default;
