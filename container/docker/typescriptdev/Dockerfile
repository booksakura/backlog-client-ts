FROM node:lts-bullseye-slim

RUN : \
    && apt-get update \
    && apt-get install -y \
        busybox-static \
        curl \
        git \
        jq \
    && :

RUN : \
    && npm install -g npm@latest \
    && :

RUN : \
    && mkdir -p /workspace/source/node_modules \
    && mkdir -p /workspace/sample/node_modules \
    && chmod -R 777 /workspace/ \
    && mkdir -p /home/node/.vscode-server \
    && chmod -R 777 /home/node/.vscode-server \
    && :

COPY src/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

WORKDIR /workspace

ENTRYPOINT ["/entrypoint.sh"]
