<p align="center">
  <img src="./assets/void-dex-logo.svg" alt="VoidDex" width="200" />
</p>

<p align="center">
  Frontend for VoidDex, a privacy-first DEX aggregator that runs swaps through Railgun's zero-knowledge shielded pool.
</p>

<p align="center">
  <strong>Sepolia testnet only. The VoidDex contracts are unaudited.</strong>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/pzzaworks/void-dex-app" alt="License: MIT" /></a>
  <a href="https://github.com/pzzaworks/void-dex-app/discussions"><img src="https://img.shields.io/github/discussions/pzzaworks/void-dex-app" alt="GitHub Discussions" /></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/node-%3E%3D20-brightgreen" alt="Node.js 20+" /></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-000000?logo=next.js&logoColor=white" alt="Next.js" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white" alt="TypeScript" /></a>
</p>

## Overview

VoidDex lets a user hold tokens in a private [Railgun](https://github.com/Railgun-Community) balance and swap them without exposing the swap to their public address. A private swap is a single Railgun cross-contract call: the input tokens are unshielded, swapped through the VoidDex router and the output is shielded back to the user's private balance.

All privacy-critical work happens in the browser. Railgun wallet keys, balance decryption and zero-knowledge proof generation run client-side through the Railgun SDK. The API handles public data (quotes, token lists, settings) and wallet-signature sign-in; it never receives Railgun keys.

VoidDex is split into three repositories:

| Repository | Description |
| --- | --- |
| [void-dex-app](https://github.com/pzzaworks/void-dex-app) (this repo) | Next.js frontend with the Railgun wallet, swap UI and documentation |
| [void-dex-api](https://github.com/pzzaworks/void-dex-api) | NestJS API for quotes, route finding, tokens, auth and settings |
| [void-dex-contracts](https://github.com/pzzaworks/void-dex-contracts) | VoidDexRouter and DEX adapter contracts (Foundry) |

## Features

- **Private Railgun wallet** - Create or import a Railgun wallet from a mnemonic, encrypted locally with a password.
- **Shield, unshield, transfer and receive** - Move tokens into and out of the private balance and send them privately.
- **Private swaps** - Swap from the shielded balance through Railgun cross-contract calls to `VoidDexRouter`, with split routes (`swapMultiRoute`) and multi-hop routes (`swapSequential`).
- **Aggregated quotes** - Quotes, routes and fees come from [void-dex-api](https://github.com/pzzaworks/void-dex-api), which compares on-chain quotes across the configured DEXes.
- **Broadcaster support** - Private transactions can be submitted through a Railgun broadcaster so the user's public wallet does not send them.
- **Wallet connection** - RainbowKit and wagmi for public wallets.
- **Built-in docs** - User documentation served at `/docs`, written in MDX under [`content/docs`](content/docs).

## Networks and deployments

VoidDex runs on the **Sepolia testnet only**. There is no mainnet deployment and no public hosted instance of the app, so run it locally with the steps below.

The app sends swaps to these contracts, configured in [`src/constants/contracts.ts`](src/constants/contracts.ts) (`VOIDDEX_ROUTER`, deployed 2026-01-02):

| Network | Chain ID | Contract | Address |
|---------|----------|----------|---------|
| Sepolia | 11155111 | VoidDexRouter | [`0x5A175fFF5B27a1f98b29c6EbB0f1Aac0181fF456`](https://sepolia.etherscan.io/address/0x5A175fFF5B27a1f98b29c6EbB0f1Aac0181fF456) |
| Sepolia | 11155111 | UniswapV3Adapter (`uniswap_v3`) | [`0x46d768aA13A86d746611676035287a0E1a0e15e8`](https://sepolia.etherscan.io/address/0x46d768aA13A86d746611676035287a0E1a0e15e8) |

> [!IMPORTANT]
> `main` passes a `deadline` argument to the router swap functions. The Sepolia router above predates that parameter, so swaps from `main` need a router redeployed from [void-dex-contracts](https://github.com/pzzaworks/void-dex-contracts) `main`.

The wallet can also connect to Ethereum, Polygon, Arbitrum and BNB Chain (`src/lib/wagmi.ts`), but no router is configured for them, so the app blocks swaps there with "VoidDex Router not available on this network". Which networks are enabled is controlled by the API settings.

## Requirements

- Node.js 20 or newer (the [`Dockerfile`](Dockerfile) uses `node:20-alpine`)
- npm
- A running [void-dex-api](https://github.com/pzzaworks/void-dex-api) (defaults to `http://localhost:3013/api`)
- A WalletConnect project ID from [cloud.walletconnect.com](https://cloud.walletconnect.com)
- A browser wallet with Sepolia ETH

## Getting started

```bash
git clone https://github.com/pzzaworks/void-dex-app.git
cd void-dex-app
npm ci --legacy-peer-deps
cp .env.local.example .env.local   # then fill in the values
npm run dev
```

Open [http://localhost:3012](http://localhost:3012). Install with `npm ci --legacy-peer-deps` so you get the exact versions in `package-lock.json`, the same way the Dockerfile does. The `postinstall` step runs `scripts/patch-fumadocs.js`, which rewrites a sidebar export in older fumadocs-ui releases so the docs build under webpack; it skips files that are not present, so it is a no-op for the locked fumadocs-ui version.

The [Quick Start guide](content/docs/quick-start.mdx) (also at `/docs/quick-start` in the running app) walks through connecting a wallet, creating a private wallet, shielding and swapping.

## Configuration

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | void-dex-api base URL. Default `http://localhost:3013/api`. |
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | WalletConnect project ID for RainbowKit. |
| `BROADCASTER_HTTP_API_URL` | Broadcaster HTTP API used by `/api/broadcaster/submit` and `/api/broadcaster/fees`. Defaults to `http://localhost:3010` in development. |
| `NEXT_PUBLIC_BROADCASTER_URL` | Broadcaster (nwaku REST) URL used by `/api/broadcaster/info`. Defaults to `http://localhost:8546` in development. |
| `NEXT_PUBLIC_POI_NODE_URLS` | Optional comma-separated Railgun Proof of Innocence node URLs for mainnets. |
| `NEXT_PUBLIC_SEPOLIA_POI_NODE_URLS` | Optional comma-separated POI node URLs for Sepolia. |
| `NEXT_PUBLIC_SWAP_DEADLINE_SECONDS` | Optional swap validity window in seconds. Default 1200 (20 minutes). |

See [`.env.local.example`](.env.local.example) for development and [`.env.production.example`](.env.production.example) for production.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server on port 3012 |
| `npm run build` | Build for production (webpack); fails on TypeScript errors |
| `npm run start` | Serve the production build on port 3012 |
| `npm run lint` | Run ESLint on `src/` with `--fix` |
| `npm run format` | Format `src/` with Prettier |

## Architecture

```text
src/
  app/          Swap page, /docs (fumadocs) and API routes for broadcaster, gas and IPFS proxies
  components/   Header, swap, onboarding and Railgun wallet UI
  hooks/        Railgun wallet, balances and private swap hooks
  services/     API client, quotes, tokens and Railgun SDK integration
  constants/    Router addresses and ABIs
content/docs/   User documentation (MDX)
```

For the full picture, including fees and the security model, see the in-app docs ([architecture](content/docs/architecture.mdx), [security](content/docs/security.mdx), [fees](content/docs/fees.mdx)) and the [VoidDex product page](https://pzza.works/products/void-dex).

## Deployment

The [`Dockerfile`](Dockerfile) builds a Next.js standalone image from `.env.production`, and [`docker-compose.yml`](docker-compose.yml) runs it on port 3012 on an external `voiddex-network` Docker network shared with the API. The image installs dependencies from `package-lock.json` with `npm ci --legacy-peer-deps`.

```bash
cp .env.production.example .env.production   # then fill in the values
docker build -t voiddex-app:latest .
docker network create voiddex-network         # once
docker compose up -d
```

## Community

- Questions and ideas: [GitHub Discussions](https://github.com/pzzaworks/void-dex-app/discussions)
- Bugs and feature requests: [GitHub Issues](https://github.com/pzzaworks/void-dex-app/issues)

## Contributing

Contributions are welcome. For larger changes, open an issue or a discussion first. Before opening a pull request, run `npm run lint` and `npm run build`. Backend and contract changes belong in [void-dex-api](https://github.com/pzzaworks/void-dex-api) and [void-dex-contracts](https://github.com/pzzaworks/void-dex-contracts).

## Security

VoidDex is a testnet project. The VoidDex router and adapter contracts have not been audited (Railgun's own contracts are separate and not part of this project). Do not use VoidDex with real funds. Please do not report security issues in public issues or discussions. Report them privately through [GitHub private vulnerability reporting](https://github.com/pzzaworks/void-dex-app/security/advisories/new) instead.

## License

Released under the [MIT License](LICENSE).
