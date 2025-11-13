import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, ScanCommand } from '@aws-sdk/lib-dynamodb';
import { getEnv } from '../utils/env.util';
import { EnvVar } from '../utils/env.util';
import { getAwsConfig } from './aws-config.service';
import { QuoteItem } from '../models/quote.model';
import { getRandomElement } from '../utils/random.util';

const config = getAwsConfig();

const dynamodbClient = DynamoDBDocumentClient.from(
    new DynamoDBClient({
        region: config.region,
        endpoint: config.endpoint,
        credentials: {
            accessKeyId: config.accessKeyId,
            secretAccessKey: config.secretAccessKey,
        },
    }),
);

export async function getRandomQuoteFromDynamodb(): Promise<string> {
    const table = getEnv(EnvVar.DDB_TABLE);

    const result = await dynamodbClient.send(
        new ScanCommand({
            TableName: table,
        }),
    );

    const items = (result.Items ?? []) as QuoteItem[];

    if (!items.length) {
        throw new Error('No quotes found in DynamoDB');
    }

    return getRandomElement<QuoteItem>(items).text;
}
