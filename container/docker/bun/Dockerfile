FROM oven/bun:1-slim

RUN : \
    && apt-get update \
    && apt-get install -y \
        busybox-static \
        curl \
        git \
        jq \
    && :

        RUN : \
    && mkdir -p /root/.vscode-server \
    && chmod -R 777 /root/.vscode-server \
    && mkdir -p /workspace \
    && chown root:root /workspace \
    && chmod -R 777 /workspace \
    && :

COPY src/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

WORKDIR /workspace

ENTRYPOINT ["/entrypoint.sh"]
