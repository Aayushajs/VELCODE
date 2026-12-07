FROM velcode/base

# Chromium hangs when usging LD_PRELOAD and MALLOC_CONF
ENV LD_PRELOAD=
ENV MALLOC_CONF=

# We don't need the standalone Chromium
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
# Set executable path for puppeteer
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

# Debian 12 ships Chromium through security updates and removes older builds, so an
# exact pin stops building after the next update. Empty = the current Debian build.
# Pin when needed: --build-arg CHROMIUM_VERSION=<version from apt-cache policy chromium>
# Puppeteer compatibility: https://pptr.dev/supported-browsers
ARG CHROMIUM_VERSION=""

# Install Chromium and fonts
# https://github.com/puppeteer/puppeteer/blob/main/docs/troubleshooting.md?plain=1#L397
RUN apt-get update --fix-missing
RUN apt-get install -y gnupg wget libxss1
RUN apt-get install -y fonts-ipafont-gothic fonts-wqy-zenhei fonts-thai-tlwg fonts-kacst fonts-freefont-ttf
RUN apt-get install -y chromium-common${CHROMIUM_VERSION:+=$CHROMIUM_VERSION} --no-install-recommends
RUN apt-get install -y chromium${CHROMIUM_VERSION:+=$CHROMIUM_VERSION} --no-install-recommends
RUN apt-get clean
