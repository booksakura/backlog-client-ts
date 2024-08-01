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
    && mkdir -p /home/node/.vscode-server \
    && chmod -R 777 /home/node/.vscode-server \
    && mkdir -p /workspace \
    && chown node:node /workspace \
    && chmod -R 777 /workspace \
    && :

COPY src/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

WORKDIR /workspace

ENTRYPOINT ["/entrypoint.sh"]
