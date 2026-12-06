#!/usr/bin/env bash

# Default version if not set
VERSION=${VERSION:-"latest"}

docker build -t velcode/base:${VERSION} -f base.Dockerfile ${DOCKER_EXTRA} .
docker build -t velcode/base-slim:${VERSION} -f slim.Dockerfile ${DOCKER_EXTRA} .
docker build -t velcode/rekoni-base:${VERSION} -f rekoni.Dockerfile ${DOCKER_EXTRA} .
docker build -t velcode/print-base:${VERSION} -f print.Dockerfile ${DOCKER_EXTRA} .
docker build -t velcode/front-base:${VERSION} -f front.Dockerfile ${DOCKER_EXTRA} .
docker build -t velcode/preview-base:${VERSION} -f preview.Dockerfile ${DOCKER_EXTRA} .