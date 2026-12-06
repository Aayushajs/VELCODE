#!/usr/bin/env bash
# Builds the local base images that the service Dockerfiles start FROM.
# Run from anywhere: sh ./dev/base-image/build.sh
set -e

cd "$(dirname "$0")"

# Default version if not set
VERSION=${VERSION:-"latest"}

docker build -t velcode/base:${VERSION} -f base.Dockerfile ${DOCKER_EXTRA} .
docker build -t velcode/base-slim:${VERSION} -f slim.Dockerfile ${DOCKER_EXTRA} .
docker build -t velcode/rekoni-base:${VERSION} -f rekoni.Dockerfile ${DOCKER_EXTRA} .
docker build -t velcode/print-base:${VERSION} -f print.Dockerfile ${DOCKER_EXTRA} .
docker build -t velcode/front-base:${VERSION} -f front.Dockerfile ${DOCKER_EXTRA} .
docker build -t velcode/preview-base:${VERSION} -f preview.Dockerfile ${DOCKER_EXTRA} .

# Service Dockerfiles pin dated tags (FROM velcode/base-slim:v20250916, ...).
# Tag the freshly built images with every pinned version found in the repository.
ROOT="$(cd ../.. && pwd)"
PINNED=$(grep -rhoE --include=Dockerfile --exclude-dir=node_modules --exclude-dir=temp --exclude-dir=.git "^FROM velcode/[a-z-]+:v[0-9]+" "$ROOT" 2>/dev/null | sed 's/^FROM //' | sort -u)
for ref in $PINNED; do
  image=${ref%%:*}
  if docker image inspect "${image}:${VERSION}" >/dev/null 2>&1; then
    docker tag "${image}:${VERSION}" "$ref"
    echo "tagged $ref"
  fi
done
# Plain `FROM velcode/base` uses :latest
if [ "$VERSION" != "latest" ]; then
  for image in base base-slim rekoni-base print-base front-base preview-base; do
    docker tag "velcode/${image}:${VERSION}" "velcode/${image}:latest"
  done
fi
