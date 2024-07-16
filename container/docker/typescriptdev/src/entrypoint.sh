#!/bin/bash

flg=0

if [ ! -d "/workspace" ]; then
  mkdir -p /workspace
fi

kill_signal_handler() {
  flg=1
}

trap kill_signal_handler SIGTERM

main() {
  while [[ $flg -eq 0 ]]
  do
    sleep 1
  done
  exit 0
}

main
