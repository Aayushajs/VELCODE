export APP_ID="$POD_GITHUB_APPID"
export CLIENT_ID="$POD_GITHUB_CLIENTID"
export CLIENT_SECRET="$POD_GITHUB_CLIENT_SECRET"
export PRIVATE_KEY="$POD_GITHUB_PRIVATE_KEY"
export SERVER_SECRET=secret
export ACCOUNTS_URL=http://localhost:3000
export COLLABORATOR_URL=ws://velcode.local:3078
export STORAGE_CONFIG="datalake|http://velcode.local:4030"
export OTEL_EXPORTER_OTLP_ENDPOINT=http://velcode.local:4318/v1/traces
rush bundle --to @velcode/pod-github
node $@ bundle/bundle.js $@