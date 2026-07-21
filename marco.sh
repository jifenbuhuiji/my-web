#!/usr/bin/env bash

marco() {
    export MARCO_PATH="$(pwd)"
    echo "$MARCO_PATH"
}

polo() {
    cd "$MARCO_PATH"
}
