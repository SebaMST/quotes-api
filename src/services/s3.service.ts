import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import { getAwsConfig } from './aws-config.service';
import { getEnv, EnvVar } from '../utils/env.util';
import { getRandomElement } from '../utils/random.util';
import { StreamingBlobPayloadOutputTypes } from '@smithy/types';

const cfg = getAwsConfig();

const s3 = new S3Client({
    region: cfg.region,
    endpoint: cfg.endpoint,
    credentials: {
        accessKeyId: cfg.accessKeyId,
        secretAccessKey: cfg.secretAccessKey,
    },
    forcePathStyle: !!cfg.endpoint,
});

export async function getRandomQuoteFromS3(): Promise<string> {
    const bucket = getEnv(EnvVar.S3_BUCKET);
    const key = getEnv(EnvVar.S3_KEY);

    const result = await s3.send(
        new GetObjectCommand({ Bucket: bucket, Key: key })
    );

    if(!result.Body) {
        throw new Error('No body found in S3 response');
    }

    const bodyString = await result.Body.transformToString();
    const quotes = JSON.parse(bodyString);

    if (!Array.isArray(quotes)) {
        throw new Error('Invalid S3 JSON format: expected an array of quotes');
    }

    return getRandomElement<string>(quotes);
}
