// VoidDex Router addresses per chain
export const VOIDDEX_ROUTER: Record<number, { router: string; adapter: string }> = {
  11155111: {
    // Sepolia Testnet - Deployed 2026-01-02 with forceApprove fix in Router + Adapter
    router: '0x5A175fFF5B27a1f98b29c6EbB0f1Aac0181fF456',
    adapter: '0x46d768aA13A86d746611676035287a0E1a0e15e8',
  },
};

/** Default validity window for router swaps: 20 minutes */
export const DEFAULT_SWAP_DEADLINE_SECONDS = 20 * 60;

/**
 * Seconds a VoidDexRouter swap stays valid after it is built.
 * Override with NEXT_PUBLIC_SWAP_DEADLINE_SECONDS (a positive integer); invalid values fall back to the default.
 */
export const SWAP_DEADLINE_SECONDS = parseDeadlineSeconds(process.env.NEXT_PUBLIC_SWAP_DEADLINE_SECONDS);

function parseDeadlineSeconds(value: string | undefined): number {
  if (!value || !/^\d+$/.test(value.trim())) return DEFAULT_SWAP_DEADLINE_SECONDS;
  const seconds = Number(value.trim());
  return Number.isSafeInteger(seconds) && seconds > 0 ? seconds : DEFAULT_SWAP_DEADLINE_SECONDS;
}

/**
 * Unix timestamp (seconds) after which VoidDexRouter rejects the swap with DeadlineExpired
 */
export function getSwapDeadline(nowMs: number = Date.now()): bigint {
  return BigInt(Math.floor(nowMs / 1000) + SWAP_DEADLINE_SECONDS);
}

/**
 * Get VoidDex router address for a chain
 */
export function getVoidDexRouterAddress(chainId: number): string | null {
  return VOIDDEX_ROUTER[chainId]?.router || null;
}

/**
 * Get VoidDex adapter address for a chain
 */
export function getVoidDexAdapterAddress(chainId: number): string | null {
  return VOIDDEX_ROUTER[chainId]?.adapter || null;
}
