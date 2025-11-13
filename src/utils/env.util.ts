export enum EnvVar {
    PORT = 'PORT',

    AWS_REGION = 'AWS_REGION',
    AWS_ENDPOINT = 'AWS_ENDPOINT',

    AWS_ACCESS_KEY_ID = 'AWS_ACCESS_KEY_ID',
    AWS_SECRET_ACCESS_KEY = 'AWS_SECRET_ACCESS_KEY',

    S3_BUCKET = 'S3_BUCKET',
    S3_KEY = 'S3_KEY',

    DDB_TABLE = 'DDB_TABLE',
    DDB_TEXT_ATTRIBUTE = 'DDB_TEXT_ATTRIBUTE',

    QUOTE_SOURCE = 'QUOTE_SOURCE',
}

export function getEnv(name: EnvVar, defaultValue?: string): string {
    const value = process.env[name];
    if (value === undefined || value === '') {
        if (defaultValue !== undefined) {
            return defaultValue;
        }
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}

export function getEnvOptional(name: EnvVar): string | undefined {
    const value = process.env[name];
    if (value === undefined || value === '') {
        return undefined;
    }
    return value;
}
