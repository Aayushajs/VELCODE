#!/usr/bin/env bash

# Default version if not set
VERSION=${VERSION:-"latest"}

docker push velcode/base:${VERSION}
docker push velcode/base-slim:${VERSION}
docker push velcode/rekoni-base:${VERSION}
docker push velcode/print-base:${VERSION}
docker push velcode/front-base:${VERSION}
docker push velcode/preview-base:${VERSION}
