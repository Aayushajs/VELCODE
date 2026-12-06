#!/bin/bash
# Supports minified mode for resource-constrained dev machines:
#   rush docker --minified   or   rush docker:min

MINIFIED=false
for arg in "$@"; do
  if [ "$arg" = "--minified" ]; then
    MINIFIED=true
    break
  fi
done

if [ "$MINIFIED" = true ]; then
  echo "Building minified docker images (excluding optional services)..."
  rush docker:build -p 20 \
    --to @velcode/pod-server \
    --to @velcode/pod-front \
    --to @velcode/prod \
    --to @velcode/pod-account \
    --to @velcode/pod-workspace \
    --to @velcode/pod-collaborator \
    --to @velcode/tool \
    --to @velcode/pod-analytics-collector \
    --to @velcode/rekoni-service \
    --to @velcode/pod-datalake \
    --to @velcode/pod-export \
    --to @velcode/pod-media \
    --to @velcode/pod-external
else
  rush docker:build -p 20 \
    --to @velcode/pod-server \
    --to @velcode/pod-front \
    --to @velcode/prod \
    --to @velcode/pod-account \
    --to @velcode/pod-workspace \
    --to @velcode/pod-collaborator \
    --to @velcode/tool \
    --to @velcode/pod-print \
    --to @velcode/pod-sign \
    --to @velcode/pod-analytics-collector \
    --to @velcode/rekoni-service \
    --to @velcode/pod-ai-bot \
    --to @velcode/import-tool \
    --to @velcode/pod-stats \
    --to @velcode/pod-fulltext \
    --to @velcode/pod-love \
    --to @velcode/pod-mail \
    --to @velcode/pod-datalake \
    --to @velcode/pod-mail-worker \
    --to @velcode/pod-export \
    --to @velcode/pod-media \
    --to @velcode/pod-preview \
    --to @velcode/pod-link-preview \
    --to @velcode/pod-external \
    --to @velcode/pod-backup \
    --to @velcode/backup-api-pod \
    --to @velcode/pod-billing \
    --to @velcode/pod-process \
    --to @velcode/pod-rating \
    --to @velcode/pod-payment \
    --to @velcode/pod-worker \
    --to @velcode/pod-events-processor
fi
