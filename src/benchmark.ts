/**
 * Side-by-side latency benchmark: your configured HyperEVM RPC vs. public rpc.hyperliquid.xyz/evm
 */
async function probe(name: string, url: string, runs = 5) {
  const times: number[] = [];
  let tip = "";
  for (let i = 0; i < runs; i++) {
    const t0 = performance.now();
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: i + 1, method: "eth_blockNumber", params: [] }),
    });
    const json = (await res.json()) as { result?: string; error?: unknown };
    const dt = performance.now() - t0;
    if (!res.ok || !json.result) throw new Error(`${name} HTTP ${res.status}: ${JSON.stringify(json)}`);
    tip = BigInt(json.result).toString();
    if (i > 0) times.push(dt); // exclude cold TLS handshake
  }
  times.sort((a, b) => a - b);
  const median = times[Math.floor(times.length / 2)];
  console.log(`${name.padEnd(28)} median: ${median.toFixed(1).padStart(6)} ms | tip: #${tip}`);
}

async function main() {
  const publicUrl = process.env.HYPEREVM_PUBLIC_RPC_URL || "https://rpc.hyperliquid.xyz/evm";
  await probe("Public HyperEVM RPC", publicUrl);
  if (process.env.HYPEREVM_RPC_URL && !process.env.HYPEREVM_RPC_URL.includes("YOUR_API_KEY")) {
    await probe("Dedicated JENSEN RPC", process.env.HYPEREVM_RPC_URL);
  } else {
    console.log("
Tip: Set HYPEREVM_RPC_URL from https://jensen.meme/rpc to benchmark your private key side-by-side.");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
