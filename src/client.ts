import { createPublicClient, defineChain, http } from "viem";

export const hyperEvm = defineChain({
  id: 999,
  name: "HyperEVM",
  nativeCurrency: { name: "HYPE", symbol: "HYPE", decimals: 18 },
  rpcUrls: {
    default: { http: [process.env.HYPEREVM_RPC_URL || "https://rpc.hyperliquid.xyz/evm"] },
  },
  blockExplorers: {
    default: { name: "HyperEVMScan", url: "https://hyperevmscan.io" },
  },
  contracts: {
    multicall3: {
      address: "0xcA11bde05977b3631167028862bE2a173976CA11",
    },
  },
});

export function createHyperEvmClient(rpcUrl = process.env.HYPEREVM_RPC_URL || "https://rpc.hyperliquid.xyz/evm") {
  return createPublicClient({
    chain: hyperEvm,
    batch: { multicall: true },
    transport: http(rpcUrl, {
      retryCount: 3,
      retryDelay: 250,
      timeout: 10_000,
    }),
  });
}
