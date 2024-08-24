#!/usr/bin/env sh

# stop_trap="${1:-SIGTERM}"
stop_trap="${1:-15}"

stop_flag=0

stop_signal_handler() {
  stop_flag=1
}

loop() {
  trap "stop_signal_handler" "$stop_trap"
  while [ "$stop_flag" -eq 0 ]
  do
    sleep 1
  done
}

main() {
  if [ ! -d "/workspace" ]; then
    mkdir -p /workspace
  fi

  chown -R node:node /home/node/.vscode-server

  loop
  exit 0

}

main
