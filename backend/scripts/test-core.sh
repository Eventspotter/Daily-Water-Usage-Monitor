#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")/.."
build_dir=$(mktemp -d)
trap 'rm -rf "$build_dir"' EXIT HUP INT TERM
javac --release 17 -d "$build_dir" src/main/java/com/aquasense/core/*.java tests/CoreChecks.java
java -cp "$build_dir" CoreChecks
