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

# Run tests with gas reporting
forge test --gas-report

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
- Custom animations for enhanced UX:
  - Fade-in, slide-in, scale-in animations for content reveal
  - Shake animation for error feedback
  - Pulse animations for loading states
  - Bounce-in for success states
  - Hover scale effects on interactive elements

### Component Stylings

### Buttons
```jsx
// Primary with hover scale
<button className="bg-primary-500 hover:bg-primary-600 hover:scale-105 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200">
// Loading state
<button className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg font-medium transition-colors animate-pulse">
// Secondary  
<button className="bg-secondary-100 hover:bg-secondary-200 text-secondary-700 px-4 py-2 rounded-lg font-medium transition-colors">
// Ghost
<button className="hover:bg-secondary-100 text-secondary-600 px-4 py-2 rounded-lg font-medium transition-colors">
```

### Cards
```jsx
// Standard card
<div className="bg-secondary-100 rounded-xl p-6 shadow-sm border border-secondary-200">
// Card with slide-in animation
<div className="bg-secondary-100 rounded-xl p-6 shadow-sm border border-secondary-200 animate-slide-up">
// Card with fade-in animation
<div className="bg-secondary-100 rounded-xl p-6 shadow-sm border border-secondary-200 animate-fade-in">
```

### Inputs
```jsx
<input className="w-full px-4 py-2 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all">
// Input with focus scale
<input className="w-full px-4 py-2 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 focus:scale-105 outline-none transition-all">
```

### Navigation
- Use `flex gap-x` for horizontal nav items
- Active state: `text-primary-600 border-b-2 border-primary-500`
- Hover state: `text-primary-500 bg-primary-50`

### States
- **Disabled:** `opacity-50 cursor-not-allowed pointer-events-none`
- **Loading:** `animate-pulse`
- **Error:** `border-red-500 focus:ring-red-500 animate-shake`
- **Success:** `border-green-500 focus:ring-green-500 animate-bounce-in`

### Testing

- Jest for frontend, Foundry for smart contracts
- Follow naming: `*.test.ts` or `*.test.tsx`
- Test one thing per test with descriptive names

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
├── contexts/        # React contexts
├── hooks/           # Custom hooks
├── utils/           # Utility functions
└── types/          # TypeScript types
```

---

## Common Tasks

```bash
# Run local blockchain
anvil

# Deploy contract locally
cd sc && make deploy-local

# Deploy to testnet
cd sc && make deploy-sepolia
```

Note: To run the frontend with a local contract, start Anvil first, then run `npm run dev` in the dapp directory.