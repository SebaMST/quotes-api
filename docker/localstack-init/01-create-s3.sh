#!/bin/bash
set -e

echo "[LocalStack] Creating S3 bucket and uploading quotes..."

awslocal s3 mb s3://quotes-bucket || true

cat <<EOF >/tmp/quotes.json
[
  "1st Success is built on consistency.",
  "2nd Success is built on consistency.",
  "3rd Success is built on consistency.",
  "4th Success is built on consistency.",
  "5th Success is built on consistency."
]
EOF

awslocal s3 cp /tmp/quotes.json s3://quotes-bucket/quotes.json

echo "[LocalStack] S3 setup done."
