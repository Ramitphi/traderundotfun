#!/usr/bin/env bash
# Installs the Solana CLI and the SBF compiler from GitHub releases (release.anza.xyz
# is not needed). Usage: ./setup-toolchain.sh [install-dir]   (default /opt/sol)
set -euo pipefail
DIR="${1:-/opt/sol}"
AGAVE=v2.3.13
TOOLS=v1.52
mkdir -p "$DIR"
cd "$DIR"
if [ ! -x solana-release/bin/solana ]; then
  curl -sSL "https://github.com/anza-xyz/agave/releases/download/$AGAVE/solana-release-x86_64-unknown-linux-gnu.tar.bz2" | tar xj
fi
if [ ! -x "pt-$TOOLS/rust/bin/rustc" ]; then
  mkdir -p "pt-$TOOLS"
  curl -sSL "https://github.com/anza-xyz/platform-tools/releases/download/$TOOLS/platform-tools-linux-x86_64.tar.bz2" | tar xj -C "pt-$TOOLS"
fi
mkdir -p "$HOME/.cache/solana/$TOOLS"
ln -sfn "$DIR/pt-$TOOLS" "$HOME/.cache/solana/$TOOLS/platform-tools"
echo "export PATH=$DIR/solana-release/bin:\$PATH"
echo "Build: cargo-build-sbf --tools-version $TOOLS --manifest-path programs/trade_run/Cargo.toml"
