# HyperEVM (Chain 999) RPC Starter — JENSEN Infrastructure

Production-ready TypeScript (**viem**) & **Foundry** starter kit for **Hyperliquid HyperEVM (Chain ID `999`)** — built by **[JENSEN](https://jensen.meme)** (**AgenticLabs Ltd**).

Includes clean, zero-boilerplate examples for:
- **Dual-block gas pricing** (`eth_gasPrice` + HyperEVM `eth_bigBlockGasPrice`)
- **Chunked `eth_getLogs` scanning** (prevents `429` rate-limit cascades & log-window timeouts)
- **Multicall3 batching** (`0xcA11bde05977b3631167028862bE2a173976CA11`)
- **Live latency benchmarking** comparing your dedicated endpoint vs. the public RPC

---

## Stop Hitting `HTTP 429` on HyperEVM

The public endpoint (`rpc.hyperliquid.xyz/evm`) caps at `100 req/min`. **[JENSEN HyperEVM RPC](https://jensen.meme/rpc)** issues dedicated private Chain 999 endpoints in **1 block (~1s)** with **no account signup, no credit card, and no auto-renew**:

| Tier | Price | Throughput | Monthly Quota | `eth_getLogs` Window |
| :--- | :--- | :--- | :--- | :--- |
| **Daddy Holder Pass** | **FREE** (`400K+ Daddy`, gasless sign-in) | `15 RPS` | `3M req / mo` | `1,000` blocks |
| **Starter** | **9 USDC** / 30d | `30 RPS` | `10M req / mo` | `1,000` blocks |
| **Builder** | **24 USDC** / 30d | `100 RPS` | `40M req / mo` | `2,000` blocks |
| **Pro / Bot** | **59 USDC** / 30d | `250 RPS` | `120M req / mo` | `5,000` blocks |

👉 **Get a private Chain 999 key in 1 tx:** **[https://jensen.meme/rpc](https://jensen.meme/rpc)**

---

## Quick Start

```bash
git clone https://github.com/AgenticLabs-Ltd/hyperevm-rpc-starter.git
cd hyperevm-rpc-starter
npm install
cp .env.example .env
```

Set `HYPEREVM_RPC_URL` in `.env` (get a key at [jensen.meme/rpc](https://jensen.meme/rpc)), then run:

```bash
# 1. Benchmark latency vs public HyperEVM RPC
npm run benchmark

# 2. Read small-block & big-block HyperEVM gas prices
npm run gas

# 3. Run resilient chunked eth_getLogs scanner
npm run logs
```

### Foundry (`cast` / `forge`)

```bash
export HYPEREVM_RPC_URL="https://rpc.jensen.meme/v1/YOUR_API_KEY"
cast block-number --rpc-url "$HYPEREVM_RPC_URL"
cast rpc eth_bigBlockGasPrice --rpc-url "$HYPEREVM_RPC_URL"
```

---

## More HyperEVM (Chain 999) Tools & Engineering Guides

- **Dedicated Chain 999 RPC Portal:** [jensen.meme/rpc](https://jensen.meme/rpc)
- **0% Fee WHYPE ↔ HYPE Unwrap, Swap & 35+ Chain HYPE Gas Bridge:** [jensen.meme/swap](https://jensen.meme/swap)
- **Guide — Fixing HyperEVM RPC 429 Rate Limits & `eth_getLogs` Timeouts:** [jensen.meme/news/articles/fixing-hyperevm-rpc-429-rate-limits-and-eth-getlogs-timeouts](https://jensen.meme/news/articles/fixing-hyperevm-rpc-429-rate-limits-and-eth-getlogs-timeouts)
- **Guide — Self-Hosted NVMe vs. Managed EVM RPC Costs (2026 TCO):** [jensen.meme/news/articles/evm-and-hyperevm-rpc-node-costs-self-hosted-nvme-vs-managed-2026](https://jensen.meme/news/articles/evm-and-hyperevm-rpc-node-costs-self-hosted-nvme-vs-managed-2026)

Maintained by **Jack Phantom** · **AgenticLabs Ltd** / **[JENSEN](https://jensen.meme)**.
