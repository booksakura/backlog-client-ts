#!/usr/bin/env bash

set -eux;

SCRIPT_DIR=$(cd $(dirname $0); pwd)
ROOT_DIR="$SCRIPT_DIR/.."

declare -r PACKAGE_JSON_PATH="${ROOT_DIR}/package.json"
declare -r CURRENT_VERSION="$(jq --raw-output ".version" "$PACKAGE_JSON_PATH")"

work_around(){
    # npm version
    # sub directory work around
    # https://github.com/npm/cli/issues/2010#issuecomment-1806105554
    mkdir -p "$ROOT_DIR/.git"
}

sync_version(){
    local tmpfile=$(mktemp)
    local jsr_path="${ROOT_DIR}/jsr.json"
    cat "$jsr_path" | jq --indent 4 ".version|=\"${CURRENT_VERSION}\"" > "$tmpfile"
    mv -v "$tmpfile" "$jsr_path"
    git add -Af "jsr.json"
}

build(){
    npm run build
    git add -Af dist
    git add -Af src/_metadata
}


copy_resource(){
    cp -v "$ROOT_DIR/../README.md" "README.md"
    git add -Af "README.md"
    cp -v "$ROOT_DIR/../LICENSE" "LICENSE"
    git add -Af "LICENSE"
}

main(){
    work_around
    sync_version
    build
    copy_resource
}

main
