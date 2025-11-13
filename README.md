# Quotes API (Node.js + TypeScript + AWS SDK v3 + LocalStack)

Simple API exposing:

- `GET /health` → `{ "status": "ok" }`
- `GET /quote` → returns a random quote from **S3** or **DynamoDB**

AWS services run locally via **LocalStack** and are automatically seeded.

---

## 1. Environment Variables

Create a `.env` file:

```
PORT=3000

AWS_REGION=us-east-1
AWS_ENDPOINT=http://localhost:4566
AWS_ACCESS_KEY_ID=test
AWS_SECRET_ACCESS_KEY=test

S3_BUCKET=quotes-bucket
S3_KEY=quotes.json

DDB_TABLE=QuotesTable

QUOTE_SOURCE=dynamodb   # or: s3
```

---

## 2. Start LocalStack (S3 + DynamoDB + Seed Data)

LocalStack is defined in `docker-compose.yml`.

Start it:

```sh
docker-compose up -d
```

This automatically:

- creates S3 bucket + uploads `quotes.json`
- creates DynamoDB table + inserts example items

---

## 3. Run the API (Development)

```sh
npm run dev
```

TypeScript compiles + Node starts with `.env`.

API runs at:

```
http://localhost:3000
```

---

## 4. Run the API (Build + Production)

```sh
npm run build
npm start
```

---

## 5. Test Endpoints

### Health:
```sh
curl http://localhost:3000/health
```

### Quote:
```sh
curl http://localhost:3000/quote
```
