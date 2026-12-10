import { createHyperEvmClient } from "./client.ts";

/**
 * Resilient chunked `eth_getLogs` scanner for HyperEVM (Chain 999).
 * Prevents 429 rate-limit cascades and oversized block-range timeouts.
 *
 * Full Chain 999 troubleshooting guide:
 * https://jensen.meme/news/articles/fixing-hyperevm-rpc-429-rate-limits-and-eth-getlogs-timeouts
 */
async function main() {
  const client = createHyperEvmClient();
  const address = (process.env.LOG_CONTRACT_ADDRESS || "0x5555555555555555555555555555555555555555") as `0x${string}`;
  const totalSpan = BigInt(process.env.LOG_BLOCK_SPAN || "1500");
  const chunkSize = 500n; // Safe on public & Starter (1k), raise to 2000n–5000n on Builder/Pro (jensen.meme/rpc)

  const tip = await client.getBlockNumber();
  const start = tip > totalSpan ? tip - totalSpan : 0n;
  let totalLogs = 0;

  for (let fromBlock = start; fromBlock <= tip; fromBlock += chunkSize) {
    const toBlock = fromBlock + chunkSize - 1n > tip ? tip : fromBlock + chunkSize - 1n;
    const logs = await client.getLogs({ address, fromBlock, toBlock });
    totalLogs += logs.length;
    console.log(`[${fromBlock}..${toBlock}] fetched ${logs.length} logs`);
  }

  console.log(`\nDone. Total logs across ${totalSpan} blocks for ${address}: ${totalLogs}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
