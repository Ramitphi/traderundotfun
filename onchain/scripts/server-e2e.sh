#!/usr/bin/env bash
# Runs the Run service against a local validator and a Postgres database.
# DATABASE_URL must point at a throwaway database with migrations applied.
# Uses throwaway keys in a temp directory; nothing touches devnet.
set -euo pipefail
: "${DATABASE_URL:?set DATABASE_URL to a throwaway database}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
WORK="$(mktemp -d)"
PORT="${E2E_RPC_PORT:-8899}"
trap 'kill $VALIDATOR 2>/dev/null || true; rm -rf "$WORK"' EXIT

solana-keygen new --no-bip39-passphrase -s -o "$WORK/deployer.json" >/dev/null
solana-keygen new --no-bip39-passphrase -s -o "$WORK/house.json" >/dev/null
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
SKIP_ENV_VALIDATION=1 MARKET_DATA_SOURCE=simulated NODE_ENV=test \
SOLANA_TEST_RPC_URL="http://127.0.0.1:$PORT" \
ONCHAIN_PROGRAM_ID="$PROGRAM_ID" ONCHAIN_HOUSE_SECRET="$(cat "$WORK/house.json")" \
ONCHAIN_E2E_DEPLOYER="$WORK/deployer.json" \
bun --conditions=react-server src/onchain/server.e2e.ts

# Paid Sprints: house squads rank but are never paid; a lone payer gets the 80% back.
SKIP_ENV_VALIDATION=1 MARKET_DATA_SOURCE=simulated NODE_ENV=test \
SOLANA_TEST_RPC_URL="http://127.0.0.1:$PORT" \
ONCHAIN_PROGRAM_ID="$PROGRAM_ID" ONCHAIN_HOUSE_SECRET="$(cat "$WORK/house.json")" \
bun --conditions=react-server src/onchain/sprint.e2e.ts

# Payouts with nobody on the Run page: only the background sweep runs.
SKIP_ENV_VALIDATION=1 MARKET_DATA_SOURCE=simulated NODE_ENV=test \
SOLANA_TEST_RPC_URL="http://127.0.0.1:$PORT" \
ONCHAIN_PROGRAM_ID="$PROGRAM_ID" ONCHAIN_HOUSE_SECRET="$(cat "$WORK/house.json")" \
bun --conditions=react-server src/onchain/sweep.e2e.ts

# The claim button: the house sends a prize or refund now; never twice.
SKIP_ENV_VALIDATION=1 MARKET_DATA_SOURCE=simulated NODE_ENV=test \
SOLANA_TEST_RPC_URL="http://127.0.0.1:$PORT" \
ONCHAIN_PROGRAM_ID="$PROGRAM_ID" ONCHAIN_HOUSE_SECRET="$(cat "$WORK/house.json")" \
bun --conditions=react-server src/onchain/claim.e2e.ts

# The safety rule: no settings, then settings with Solana unreachable.
SKIP_ENV_VALIDATION=1 MARKET_DATA_SOURCE=simulated NODE_ENV=test \
SOLANA_TEST_RPC_URL="http://127.0.0.1:$PORT" FALLBACK_MODE="no on-chain settings" \
bun --conditions=react-server src/onchain/server-fallback.e2e.ts

SKIP_ENV_VALIDATION=1 MARKET_DATA_SOURCE=simulated NODE_ENV=test \
SOLANA_TEST_RPC_URL="http://127.0.0.1:1" \
ONCHAIN_PROGRAM_ID="$PROGRAM_ID" ONCHAIN_HOUSE_SECRET="$(cat "$WORK/house.json")" \
FALLBACK_MODE="Solana unreachable" \
bun --conditions=react-server src/onchain/server-fallback.e2e.ts
