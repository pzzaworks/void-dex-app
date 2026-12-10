<p align="center">
  <img src="./assets/void-dex-logo.svg" alt="VoidDex" width="200" />
</p>

Privacy-first DEX aggregator frontend. Combines best swap rates with Railgun's zero-knowledge privacy technology. All privacy operations happen client-side - your keys never leave your browser.

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Installation

```bash
npm install
cp .env.example .env
npm run dev
```

## Core Features

- **Client-Side Privacy**: All ZK proof generation happens in your browser
- **Railgun Integration**: Shield, transfer, and swap tokens privately
- **DEX Aggregation**: Best rates across Uniswap, SushiSwap, and more
- **Multi-Chain Support**: Ethereum, Polygon, Arbitrum, and other networks
- **Wallet Connection**: RainbowKit + Wagmi for seamless wallet integration

## Security Model

Your keys stay with you:
- Private keys never leave your browser
- Railgun viewing/spending keys are client-side only
- ZK proofs generated locally via WASM
- Server only handles non-sensitive quote aggregation

## Deployments

VoidDex runs on the **Sepolia testnet only**. There is no mainnet deployment yet.

The app itself is not deployed at a public URL: this repository does not reference a hosted instance (`metadataBase` in `src/app/layout.tsx` is `http://localhost:3000`), so run it locally with the steps above.

The app sends swaps to these contracts, configured in [`src/constants/contracts.ts`](src/constants/contracts.ts) (`VOIDDEX_ROUTER`, deployed 2026-01-02):

| Network | Chain ID | Contract | Address |
|---------|----------|----------|---------|
| Sepolia | 11155111 | VoidDexRouter | [`0x5A175fFF5B27a1f98b29c6EbB0f1Aac0181fF456`](https://sepolia.etherscan.io/address/0x5A175fFF5B27a1f98b29c6EbB0f1Aac0181fF456) |
| Sepolia | 11155111 | UniswapV3Adapter (`uniswap_v3`) | [`0x46d768aA13A86d746611676035287a0E1a0e15e8`](https://sepolia.etherscan.io/address/0x46d768aA13A86d746611676035287a0E1a0e15e8) |

The wallet can also connect to Ethereum, Polygon, Arbitrum and BNB Chain (`src/lib/wagmi.ts`), but no router is configured for them, so the app blocks swaps there with "VoidDex Router not available on this network". Contract sources live in [void-dex-contracts](https://github.com/pzzaworks/void-dex-contracts).

## Documentation

For detailed documentation, visit [https://pzza.works/products/void-dex](https://pzza.works/products/void-dex)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

VoidDex Team - [https://pzza.works/products/void-dex](https://pzza.works/products/void-dex)

Project Link: [https://github.com/pzzaworks/void-dex-app](https://github.com/pzzaworks/void-dex-app)
