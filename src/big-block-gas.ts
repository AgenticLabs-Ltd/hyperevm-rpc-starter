import { formatGwei } from "viem";
import { createHyperEvmClient } from "./client.ts";

/**
 * Queries both standard small-block gas price (`eth_gasPrice`) and
 * HyperEVM dual-block big-block gas price (`eth_bigBlockGasPrice`).
 *
 * Dedicated HyperEVM RPC endpoints with `eth_bigBlockGasPrice` support:
 * https://jensen.meme/rpc
 */
async function main() {
  const client = createHyperEvmClient();
  const [blockNumber, smallGasWei, bigGasHex] = await Promise.all([
    client.getBlockNumber(),
    client.getGasPrice(),
    client.request({ method: "eth_bigBlockGasPrice" as never }).catch(() => null) as Promise<`0x${string}` | null>,
  ]);

  console.log(`HyperEVM Chain 999 Tip Block : #${blockNumber.toLocaleString()}`);
  console.log(`Small-block eth_gasPrice     : ${formatGwei(smallGasWei)} gwei`);
  if (bigGasHex) {
    console.log(`Big-block eth_bigBlockGasPrice: ${formatGwei(BigInt(bigGasHex))} gwei`);
  } else {
    console.log("Big-block eth_bigBlockGasPrice: unavailable on current endpoint (supported on https://jensen.meme/rpc)");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
