#!/usr/bin/env bash
# Builds the local base images that the service Dockerfiles start FROM.
# Run from anywhere: sh ./dev/base-image/build.sh
# One failing image does not stop the others; failures are listed at the end.

cd "$(dirname "$0")" || exit 1

# Default version if not set
VERSION=${VERSION:-"latest"}

FAILED=""
build () {
  name=$1
  file=$2
  if docker build -t "velcode/${name}:${VERSION}" -f "$file" ${DOCKER_EXTRA} .; then
    echo "built velcode/${name}:${VERSION}"
  else
    echo "FAILED velcode/${name}:${VERSION}"
    FAILED="$FAILED $name"
  fi
}

# base and base-slim first: the others start FROM them.
build base base.Dockerfile
build base-slim slim.Dockerfile
build front-base front.Dockerfile
build preview-base preview.Dockerfile
build rekoni-base rekoni.Dockerfile
build print-base print.Dockerfile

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
    if docker image inspect "velcode/${image}:${VERSION}" >/dev/null 2>&1; then
      docker tag "velcode/${image}:${VERSION}" "velcode/${image}:latest"
    fi
  done
fi

if [ -n "$FAILED" ]; then
  echo "Base images that failed to build:$FAILED"
  exit 1
fi
