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
  
- Fixed drag and drop functionality in FileUploader component
  - Corrected drag enter/leave handling using a counter ref to properly track drag state
  - Modified drop handler to directly calculate file hash using async/await
  - Removed problematic event dispatch approach
  - Ensures file info and hash display work correctly for both drag-drop and file selector

### Changed
- Redeployed contract to new address: `0x5FbDB2315678afecb367f032d93F642f64180aa3`
  
- Enhanced UI with compact design and animations:
  - Reduced padding, margins, and element sizes throughout the app for a more compact look
  - Added Tailwind CSS-only animations (fade-in, slide-up, scale-in, shake, pulse, check-draw, bounce-in)
  - Applied hover scale effects to interactive elements
  - Added loading states with pulse animations
  - Added success/error feedback with bounce-in/shake animations
  - Implemented staggered animations for lists

### Added
- AGENTS.md file with comprehensive development guidelines:
  - Build/lint/test commands for both smart contract and frontend
  - Code style guidelines (imports, formatting, types, naming, error handling)
  - Compact mode guidelines for space-efficient UI
  - Animation specifications for UI components

## Files Changed

| File | Change |
|------|--------|
| `sc/src/DocumentRegistry.sol` | `getDocumentInfo()` now returns flat values |
| `sc/test/DocumentRegistry.t.sol` | Updated test to destructure flat returns |
| `dapp/hooks/useContract.ts` | Changed ABI tuple → flat, added `as any` cast |
| `dapp/.env.local` | Updated contract address |
| `dapp/AGENTS.md` | Added development guidelines, commands, and style rules |
| `dapp/tailwind.config.js` | Added custom animations and keyframes |
| `dapp/app/page.tsx` | Made UI more compact |
| `dapp/components/FileUploader.tsx` | Fixed drag and drop, added animations, made compact |
| `dapp/components/DocumentSigner.tsx` | Made compact, added animations |
| `dapp/components/DocumentVerifier.tsx` | Made compact, added animations |
| `dapp/components/DocumentHistory.tsx` | Made compact, added animations |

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