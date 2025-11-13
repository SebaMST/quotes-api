import { EnvVar, getEnv } from '../utils/env.util';
import { getRandomQuoteFromDynamodb } from './dynamodb.service';
import { getRandomQuoteFromS3 } from './s3.service';

export enum QuoteSource {
    S3 = 's3',
    DYNAMODB = 'dynamodb',
}

export async function getQuote(): Promise<string> {
    const quoteSource = getEnv(EnvVar.QUOTE_SOURCE).toLowerCase();

    switch (quoteSource) {
        case QuoteSource.S3:
            return getRandomQuoteFromS3();

        case QuoteSource.DYNAMODB:
            return getRandomQuoteFromDynamodb();

        default:
            throw new Error(
                `Invalid QUOTE_SOURCE value: '${quoteSource}'. Must be '${QuoteSource.S3}' or '${QuoteSource.DYNAMODB}'.`,
            );
    }
}
