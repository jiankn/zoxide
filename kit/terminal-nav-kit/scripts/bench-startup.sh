#!/usr/bin/env bash
set -euo pipefail

SHELL_NAME="zsh"
RUNS=10

while [[ $# -gt 0 ]]; do
  case "$1" in
    --shell) SHELL_NAME="${2:-zsh}"; shift 2 ;;
    --runs)  RUNS="${2:-10}"; shift 2 ;;
    *) shift ;;
  esac
done

if ! command -v "$SHELL_NAME" >/dev/null 2>&1; then
  echo "Shell not found: ${SHELL_NAME}" >&2
  exit 1
fi

echo "Measuring ${RUNS} interactive startup runs for '${SHELL_NAME} -i -c exit'..."

python3 - "$SHELL_NAME" "$RUNS" <<'PY'
import statistics, subprocess, sys, time

shell = sys.argv[1]
runs = int(sys.argv[2])
samples = []

for i in range(runs):
    t0 = time.perf_counter()
    subprocess.run([shell, "-i", "-c", "exit"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False)
    ms = (time.perf_counter() - t0) * 1000.0
    samples.append(ms)
    print(f"  run {i + 1:2d}: {ms:6.1f} ms")

print(f"\nMedian: {statistics.median(samples):.1f} ms | Min: {min(samples):.1f} ms | Max: {max(samples):.1f} ms")
PY
