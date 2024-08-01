#!/usr/bin/env bash

set -eux;

SCRIPT_DIR=$(cd $(dirname $0); pwd)
ROOT_DIR="$SCRIPT_DIR/.."

declare -r PACKAGE_JSON_PATH="${ROOT_DIR}/package.json"
declare -r CURRENT_VERSION="$(jq --raw-output ".version" "$PACKAGE_JSON_PATH")"

sync_version(){
    local tmpfile=$(mktemp)
    local jsr_path="${ROOT_DIR}/jsr.json"
    cat "$jsr_path" | jq --indent 4 ".version|=\"${CURRENT_VERSION}\"" > "$tmpfile"
    mv -v "$tmpfile" "$jsr_path"
}

build(){
    :
    # npm build
    # git add -A dist
    # git add -A docs
}

main(){
    sync_version
    # build
}

main
