#!/bin/bash
set -e

echo "[LocalStack] Creating DynamoDB table and inserting sample items..."

awslocal dynamodb create-table \
  --table-name QuotesTable \
  --attribute-definitions AttributeName=id,AttributeType=S \
  --key-schema AttributeName=id,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST || true

awslocal dynamodb put-item \
  --table-name QuotesTable \
  --item '{"id": {"S": "1"}, "text": {"S": "1st Mastery comes from practice."}}'

awslocal dynamodb put-item \
  --table-name QuotesTable \
  --item '{"id": {"S": "2"}, "text": {"S": "2nd Mastery comes from practice."}}'

awslocal dynamodb put-item \
  --table-name QuotesTable \
  --item '{"id": {"S": "3"}, "text": {"S": "3rd Mastery comes from practice."}}'

awslocal dynamodb put-item \
  --table-name QuotesTable \
  --item '{"id": {"S": "4"}, "text": {"S": "4th Mastery comes from practice."}}'

awslocal dynamodb put-item \
  --table-name QuotesTable \
  --item '{"id": {"S": "5"}, "text": {"S": "5th Mastery comes from practice."}}'

echo "[LocalStack] DynamoDB setup done."
