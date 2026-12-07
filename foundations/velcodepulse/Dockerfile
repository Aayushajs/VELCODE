FROM --platform=$BUILDPLATFORM rust:1.88 AS builder
ARG TARGETPLATFORM
# Optional: limit parallel compile jobs on machines with little memory (unset = all CPUs).
ARG BUILD_JOBS

WORKDIR /tmp/build

COPY . .

RUN \
    if [ "$TARGETPLATFORM" = "linux/amd64" ]; then \
        cargo build ${BUILD_JOBS:+-j $BUILD_JOBS} --release --target=x86_64-unknown-linux-gnu ; \
    elif [ "$TARGETPLATFORM" = "linux/arm64" ]; then \
        apt-get update && apt-get install -y \
        gcc-aarch64-linux-gnu \
        g++-aarch64-linux-gnu \
        libc6-dev-arm64-cross \
        && rm -rf /var/lib/apt/lists/* ; \
\
        rustup target add aarch64-unknown-linux-gnu ; \
\
        export CC_aarch64_unknown_linux_gnu=aarch64-linux-gnu-gcc ; \
        export CXX_aarch64_unknown_linux_gnu=aarch64-linux-gnu-g++ ; \
        export CARGO_TARGET_AARCH64_UNKNOWN_LINUX_GNU_LINKER=aarch64-linux-gnu-gcc ; \
\
        cargo build ${BUILD_JOBS:+-j $BUILD_JOBS} --release --target=aarch64-unknown-linux-gnu ; \
    else \
      echo "Unexpected target platform: $TARGETPLATFORM" && exit 1 ; \
    fi

FROM debian:12-slim

ARG TARGET
COPY --from=builder /tmp/build/target/*/release/velcodepulse /usr/local/bin/velcodepulse
RUN apt-get update && apt-get install -y ca-certificates && rm -rf /var/lib/apt/lists/*

ENTRYPOINT ["/usr/local/bin/velcodepulse"]
