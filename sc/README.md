## Foundry

**Foundry is a blazing fast, portable and modular toolkit for Ethereum application development written in Rust.**

Foundry consists of:

- **Forge**: Ethereum testing framework (like Truffle, Hardhat and DappTools).
- **Cast**: Swiss army knife for interacting with EVM smart contracts, sending transactions and getting chain data.
- **Anvil**: Local Ethereum node, akin to Ganache, Hardhat Network.
- **Chisel**: Fast, utilitarian, and verbose solidity REPL.

## Documentation

https://book.getfoundry.sh/

## Usage

### Installation

```bash
forge install foundry-rs/forge-std
```

### Build

```shell
$ forge build
```

### Test

```shell
$ forge test
```

### Format

```shell
$ forge fmt
```

### Gas Snapshots

```shell
$ forge snapshot
```

### Anvil

```shell
$ anvil
```

### Deploy

```shell
$ forge script script/Counter.s.sol:CounterScript --rpc-url <your_rpc_url> --private-key <your_private_key>
```

### Cast

```shell
$ cast <subcommand>
```

### Help

```shell
$ forge --help
$ anvil --help
$ cast --help
```

---

## Contract Updates

### Latest Fix - ENS Resolution Error

**Date**: 2026-04-24

**Issue**: `network does not support ENS (operation="getEnsAddress")` error when calling `getDocumentInfo()` on Anvil (chain ID 31337)

**Root Cause**: ethers.js v6 attempts to resolve ENS type names when decoding tuple structs. Anvil has no ENS registry, causing the error:
```
network does not support ENS (operation="getEnsAddress", info={ "network": { "chainId": "31337", "name": "unknown" } }, code=UNSUPPORTED_OPERATION, version=6.15.0)
```

**Solution**: Changed `getDocumentInfo()` to return flat values instead of struct:

```solidity
// Before (struct return - causes ENS error on Anvil)
function getDocumentInfo(bytes32 _hash) external view returns (Document memory document)

// After (flat returns - works on Anvil)
function getDocumentInfo(bytes32 _hash) external view returns (
    bytes32 hash, 
    uint256 timestamp, 
    address signer, 
    bytes memory signature, 
    bool exists
)
```

**Test Updated**: `test/DocumentRegistry.t.sol` - Updated to destructure flat returns:
```solidity
(bytes32 hash, uint256 ts, address signer,,) = documentRegistry.getDocumentInfo(documentHash);
```

**Deployment**: `0x5FbDB2315678afecb367f032d93F642f64180aa3`

**Files Changed**:
- `src/DocumentRegistry.sol`
- `test/DocumentRegistry.t.sol`
