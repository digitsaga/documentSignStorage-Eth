# AGENTS.md - Agentic Coding Guidelines

This repository contains a document signing and storage dApp:
- **sc/** - Solidity smart contract (Foundry)
- **dapp/** - Next.js frontend (TypeScript, React, Tailwind)

---

## Build / Lint / Test Commands

### Smart Contract (sc/)

```bash
# Install dependencies
forge install OpenZeppelin/openzeppelin-contracts
forge install foundry-rs/forge-std

# Build
forge build

# Run all tests
forge test

# Run specific test
forge test --match-test testStoreDocument

# Run tests with verbose output
forge test -vvv

# Run coverage
forge coverage

# Clean build artifacts
forge clean
```

### Frontend (dapp/)

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Build for production
npm run build

# Lint (ESLint)
npm run lint

# Run tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run single test (Jest)
npm test -- --testNamePattern="test name"
npm test -- --testPathPattern="integration"
```

---

## Code Style Guidelines

### General

- TypeScript strict mode enabled (`strict: true`)
- ESLint with `next/core-web-vitals` and `next/typescript` configs
- Use functional components with hooks
- Use `'use client'` directive for client-side components

### Imports

- Path aliases: `@/*` maps to `./src/*` or root
- Order: external libraries, then relative imports
- Use named exports for utilities and hooks

```typescript
import { useState } from 'react'
import { useContract } from '@/hooks/useContract'
import { HashUtils } from '@/utils/hash'
```

### Formatting

- 2 spaces for indentation
- Single quotes for strings in JS/TS
- Max line length: 100 characters

### Types

- Explicit types for function parameters and return types
- Use interfaces for object shapes
- Avoid `any` - use `unknown` if uncertain

```typescript
interface DocumentInfo {
  hash: string
  timestamp: bigint
  signer: string
  signature: string
}
```

### Naming Conventions

- **Components**: PascalCase (`DocumentVerifier.tsx`)
- **Hooks**: camelCase with `use` prefix (`useContract.ts`)
- **Utilities**: PascalCase (`HashUtils.ts`)
- **Variables**: camelCase
- **Constants**: UPPER_SNAKE_CASE

### Error Handling

- Use try/catch for async operations
- Provide meaningful error messages
- Handle contract errors gracefully

```typescript
try {
  const result = await contract.method()
} catch (error: unknown) {
  if (error instanceof Error) {
    // Handle error
  }
}
```

### Smart Contract (Solidity)

- Use Solidity 0.8.20+ (`pragma solidity ^0.8.20`)
- Include SPDX license identifier
- Use NatSpec comments for documentation
- Use events for state changes
- Use modifiers for validation

### CSS / Styling

- Use Tailwind CSS with dark mode support
- Use `clsx` and `tailwind-merge` for conditional classes

### Testing

- Jest for frontend, Foundry for smart contracts
- Follow naming: `*.test.ts` or `*.test.tsx`
- Test one thing per test with descriptive names

---

## Project Structure

```
sc/                   # Smart contract (Foundry)
├── src/              # Contract source
├── test/             # Tests
├── script/           # Deployment scripts
└── Makefile          # Build commands

dapp/                 # Next.js frontend
├── app/              # App router pages
├── components/       # React components
├── contexts/         # React contexts
├── hooks/            # Custom hooks
├── utils/            # Utility functions
└── types/            # TypeScript types
```

---

## Common Tasks

```bash
# Run local blockchain
cd sc && anvil

# Deploy contract locally
cd sc && make deploy-local

# Deploy to testnet
cd sc && make deploy-sepolia
```

Note: To run the frontend with a local contract, start Anvil first, then run `npm run dev` in the dapp directory.
  Apr 13 
  Session   AGENTS.md creation and guidelines for codebase op…
  Continue  opencode -s ses_2bbcec139ffeHQ40RCQXZNvzg9