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

# Parallel docker builds; lower it on machines with little memory, e.g.
#   DOCKER_BUILD_PARALLELISM=4 rush docker:min
PARALLELISM=${DOCKER_BUILD_PARALLELISM:-20}

if [ "$MINIFIED" = true ]; then
  echo "Building minified docker images (excluding optional services)..."
  # Every velcode/* image used by dev/docker-compose.yaml + docker-compose.min.yaml
  # (velcodelake and stream are built by compose from source).
  rush docker:build -p "$PARALLELISM" \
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
    --to @velcode/pod-events-processor \
    --to @velcode/pod-worker \
    --to @velcode/pod-external
else
  rush docker:build -p "$PARALLELISM" \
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
