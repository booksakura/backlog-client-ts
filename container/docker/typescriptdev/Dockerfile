FROM node:lts-bullseye

RUN : \
    && npm install -g npm@latest \
    && :

RUN : \
    && mkdir -p /workspace/source/node_modules \
    && chmod -R 777 /workspace/ \
    && :

COPY src/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

WORKDIR /workspace

ENTRYPOINT ["/entrypoint.sh"]
