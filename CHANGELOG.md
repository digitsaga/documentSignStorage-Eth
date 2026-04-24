# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed

- ENS resolution error on Anvil (chain 31337) when calling `getDocumentInfo()`
  - Changed contract ABI to use flat returns instead of struct tuple
  - ethers.js v6 attempts to resolve ENS type names when decoding tuple structs
  - Anvil (chain ID 31337) has no ENS registry, causing "network does not support ENS" error
  - Updated Solidity `DocumentRegistry.getDocumentInfo()` to return individual values
  - Updated TypeScript `useContract` hook with flat ABI definition

### Changed

- Redeployed contract to new address: `0x5FbDB2315678afecb367f032d93F642f64180aa3`

### Files Changed

| File | Change |
|------|--------|
| `sc/src/DocumentRegistry.sol` | `getDocumentInfo()` now returns flat values |
| `sc/test/DocumentRegistry.t.sol` | Updated test to destructure flat returns |
| `dapp/hooks/useContract.ts` | Changed ABI tuple → flat, added `as any` cast |
| `dapp/.env.local` | Updated contract address |

---

## [1.0.0] - Initial Release

### Added

- DocumentRegistry smart contract for storing and verifying document hashes
- Frontend dApp with Next.js, TypeScript, and Tailwind CSS
- File upload and SHA-256 hash calculation
- Digital signature using Anvil wallets
- Document verification functionality
- Document history view
- Multi-wallet selector (10 Anvil wallets)
- React Context API for global wallet state
- Confirmation alerts before signing and storing
- Detailed logging for debugging

### Technical Stack

- **Smart Contract**: Solidity + Foundry
- **Frontend**: Next.js 14 + TypeScript + Tailwind CSS
- **Blockchain**: ethers.js v6 + JsonRpcProvider
- **Local Node**: Anvil (Foundry)
- **Testing**: Forge (Foundry) + Jest (Frontend)