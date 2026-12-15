#!/usr/bin/env bash
# End-to-end test of the TypeScript client against a local Solana validator.
# Uses throwaway keys in a temp directory; nothing touches devnet.
# Needs: solana-test-validator on PATH, target/deploy/trade_run.so built.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
WORK="$(mktemp -d)"
PORT="${E2E_RPC_PORT:-8899}"
trap 'kill $VALIDATOR 2>/dev/null || true; rm -rf "$WORK"' EXIT

solana-keygen new --no-bip39-passphrase -s -o "$WORK/deployer.json" >/dev/null
PROGRAM_ID="$(grep -o 'declare_id!("[^"]*")' "$ROOT/onchain/programs/trade_run/src/lib.rs" | cut -d'"' -f2)"

solana-test-validator --reset --quiet --ledger "$WORK/ledger" --rpc-port "$PORT" \
  --faucet-port $((PORT + 1000)) --gossip-port $((PORT + 2000)) --dynamic-port-range $((PORT + 3000))-$((PORT + 3100)) \
  --upgradeable-program "$PROGRAM_ID" "$ROOT/onchain/target/deploy/trade_run.so" "$WORK/deployer.json" &
VALIDATOR=$!

for _ in $(seq 1 60); do
  curl -s "http://127.0.0.1:$PORT" -X POST -H 'content-type: application/json' \
    -d '{"jsonrpc":"2.0","id":1,"method":"getHealth"}' | grep -q '"ok"' && break
  sleep 1
done

cd "$ROOT/apps/web"
ONCHAIN_E2E_RPC="http://127.0.0.1:$PORT" ONCHAIN_E2E_DEPLOYER="$WORK/deployer.json" \
ONCHAIN_E2E_PROGRAM_ID="$PROGRAM_ID" bun test src/onchain/onchain.e2e.test.ts --timeout 120000
