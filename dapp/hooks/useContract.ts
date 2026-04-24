import { useState, useEffect } from 'react'
import { ethers } from 'ethers'
import { useMetaMask } from './useMetaMask'

// ============================================================================
// Contract ABI
// ============================================================================
// NOTE: Using flat returns instead of tuple returns to avoid ethers.js v6 ENS
// type resolution on unknown struct fields. Anvil (chain 31337) has no ENS registry,
// so tuple-based ABI with struct fields causes:
//   Error: "network does not support ENS (operation="getEnsAddress", ...)"
const CONTRACT_ABI = [
  "function storeDocumentHash(bytes32 _hash, uint256 _timestamp, bytes memory _signature, address _signer) external",
  "function verifyDocument(bytes32 _hash, address _signer, bytes memory _signature) external returns (bool)",
  // Flat returns avoid ENS resolution issue with tuple structs on Anvil
  "function getDocumentInfo(bytes32 _hash) external view returns (bytes32 hash, uint256 timestamp, address signer, bytes signature, bool exists)",
  "function getDocumentSignature(bytes32 _hash) external view returns (bytes memory)",
  "function isDocumentStored(bytes32 _hash) external view returns (bool)",
  "function getDocumentCount() external view returns (uint256)",
  "function getDocumentHashByIndex(uint256 _index) external view returns (bytes32)",
  "event DocumentStored(bytes32 indexed hash, address indexed signer, uint256 timestamp, bytes signature)",
  "event DocumentVerified(bytes32 indexed hash, address indexed signer, bool isValid)"
]

// ============================================================================
// Contract Types
// ============================================================================
type DocumentRegistryContract = ethers.Contract & {
  storeDocumentHash: (hash: string, timestamp: number, signature: string, signer: string) => Promise<ethers.TransactionResponse>
  verifyDocument: (hash: string, signer: string, signature: string) => Promise<boolean>
  // Flat return type - each field returned individually (not as struct)
  getDocumentInfo: (hash: string) => Promise<[string, bigint, string, string, boolean]>
  getDocumentSignature: (hash: string) => Promise<string>
  isDocumentStored: (hash: string) => Promise<boolean>
  getDocumentCount: () => Promise<bigint>
  getDocumentHashByIndex: (index: number) => Promise<string>
}

// ============================================================================
// Hook: useContract
// ============================================================================
// Provides typed interface to the DocumentRegistry smart contract deployed on Anvil.
// Uses wallet derived from ANVIL_MNEMONIC (not MetaMask browser extension) for signing.
// NOTE: provider is ethers.JsonRpcProvider pointing to localhost:8545 (Anvil).
export function useContract() {
  const { provider, account, isConnected, getSigner } = useMetaMask()
  const [contract, setContract] = useState<ethers.Contract | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Contract address from environment - set via NEXT_PUBLIC_CONTRACT_ADDRESS in .env.local
  const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || ''

  // Initialize contract instance when provider becomes available
  useEffect(() => {
    if (!provider || !contractAddress) return

    try {
      // Create contract with flat ABI to avoid ENS tuple resolution on Anvil
      // NOTE: cast to any to bypass strict type checking on custom ABI methods.
      // ethers.js v6 Contract type doesn't include our custom methods from the ABI.
      const instance = new ethers.Contract(contractAddress, CONTRACT_ABI, provider) as any
      setContract(instance)
      setError(null)
    } catch (err: any) {
      setError(err.message || 'Failed to create contract instance')
    }
  }, [provider, contractAddress])

  // ============================================================================
  // storeDocumentHash
  // ============================================================================
  // Stores a document hash + signature on-chain. Requires connected wallet (Anvil signer).
  const storeDocumentHash = async (
    hash: string,
    timestamp: number,
    signature: string,
    signerAddress: string
  ) => {
    if (!contract || !isConnected || !account) {
      setError('Contract not loaded or wallet not connected.')
      return
    }
    setIsLoading(true)
    setError(null)

    try {
      const signer = await getSigner()
      // Cast to any to access ABI methods not in ethers.Contract base type
      const contractWithSigner = (contract as any).connect(signer)
      const tx = await contractWithSigner.storeDocumentHash(hash, timestamp, signature, signerAddress)
      // Wait for transaction confirmation (1 block on Anvil)
      await tx.wait()
      return tx.hash
    } catch (err: any) {
      setError(err.message || 'Failed to store document hash.')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  // ============================================================================
  // verifyDocument
  // ============================================================================
  // Verifies a stored document hash against provided signature and signer address.
  const verifyDocument = async (hash: string, signer: string, signature: string) => {
    if (!contract) { setError('Contract not loaded.'); return false }
    setIsLoading(true)
    setError(null)

    try {
      const isValid = await contract.verifyDocument(hash, signer, signature)
      return isValid
    } catch (err: any) {
      setError(err.message || 'Failed to verify document.')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  // ============================================================================
  // getDocumentInfo
  // ============================================================================
  // Retrieves full document record. Returns flat array - caller accesses by index.
  //   [0] hash, [1] timestamp, [2] signer, [3] signature, [4] exists
  const getDocumentInfo = async (hash: string) => {
    if (!contract) { setError('Contract not loaded.'); return null }
    setIsLoading(true)
    setError(null)

    try {
      // Flat returns: ethers decodes each field individually (no ENS needed)
      const info: [string, bigint, string, string, boolean] = await contract.getDocumentInfo(hash)
      return {
        hash: info[0],
        timestamp: Number(info[1]),
        signer: info[2],
        signature: info[3],
        exists: info[4],
      }
    } catch (err: any) {
      setError(err.message || 'Failed to get document info.')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  // ============================================================================
  // getDocumentSignature
  // ============================================================================
  const getDocumentSignature = async (hash: string) => {
    if (!contract) { setError('Contract not loaded.'); return '' }
    setIsLoading(true)
    setError(null)

    try {
      return await contract.getDocumentSignature(hash)
    } catch (err: any) {
      setError(err.message || 'Failed to get document signature.')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  // ============================================================================
  // isDocumentStored
  // ============================================================================
  const isDocumentStored = async (hash: string) => {
    if (!contract) { setError('Contract not loaded.'); return false }
    setIsLoading(true)
    setError(null)

    try {
      return await contract.isDocumentStored(hash)
    } catch (err: any) {
      setError(err.message || 'Failed to check if document is stored.')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  // ============================================================================
  // getDocumentCount
  // ============================================================================
  const getDocumentCount = async () => {
    if (!contract) { setError('Contract not loaded.'); return 0 }
    setIsLoading(true)
    setError(null)

    try {
      return Number(await contract.getDocumentCount())
    } catch (err: any) {
      setError(err.message || 'Failed to get document count.')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  // ============================================================================
  // getDocumentHashByIndex
  // ============================================================================
  const getDocumentHashByIndex = async (index: number) => {
    if (!contract) { setError('Contract not loaded.'); return '' }
    setIsLoading(true)
    setError(null)

    try {
      return await contract.getDocumentHashByIndex(index)
    } catch (err: any) {
      setError(err.message || 'Failed to get document hash by index.')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return {
    contract,
    isLoading,
    error,
    storeDocumentHash,
    verifyDocument,
    getDocumentInfo,
    getDocumentSignature,
    isDocumentStored,
    getDocumentCount,
    getDocumentHashByIndex,
  }
}