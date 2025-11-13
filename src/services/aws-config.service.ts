import { EnvVar, getEnv, getEnvOptional } from '../utils/env.util';

export interface AwsConfig {
    region: string;
    endpoint?: string;
    accessKeyId: string;
    secretAccessKey: string;
}

export function getAwsConfig(): AwsConfig {
    return {
        region: getEnv(EnvVar.AWS_REGION),
        endpoint: getEnvOptional(EnvVar.AWS_ENDPOINT),
        accessKeyId: getEnv(EnvVar.AWS_ACCESS_KEY_ID),
        secretAccessKey: getEnv(EnvVar.AWS_SECRET_ACCESS_KEY),
    };
}
