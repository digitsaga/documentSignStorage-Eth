# dApp Components Hierarchy

```mermaid
architecture-beta
    service user(mdi:account)
    service anvil(iconify:mdi:wallet)

    user:R --> L:anvil
```
```mermaid
architecture-beta
    service frontend(iconify:logos:nextjs)
    service backend(iconify:mdi:wallet)
    service blockchain(iconify:logos:ethereum)

    frontend:R --> L:backend
    backend:R --> L:blockchain
```

```mermaid
flowchart TB
    %% Top Layer: Layout and Providers
    A[Root Layout] --> B[Providers Layer]
    B --> C[MetaMask Provider]
    B --> D[Query Client Provider]
    B --> E[Theme Provider]

    %% Hooks Layer
    C --> F[useMetaMask Hook]
    D --> G[useQuery Hook]
    
    %% Main Page Layer
    B --> H[Home Page]
    H --> I[Header Section]
    H --> J[Navigation Tabs]
    H --> K[Main Content Area]
    
    %% Header Components
    I --> L[Wallet Connection UI]
    
    %% Navigation Tabs
    J --> M[Upload & Sign Tab]
    J --> N[Verify Tab]
    J --> O[History Tab]
    
    %% Main Content Components
    K --> P[File Uploader Component]
    K --> Q[Document Signer Component]
    K --> R[Document Verifier Component]
    K --> S[Document History Component]
    
    %% Feature Component Dependencies
    P --> T[useFileHash Hook]
    P --> U[Hash Utils]
    
    Q --> V[useMetaMask Hook]
    Q --> W[useContract Hook]
    Q --> X[Ethers Utils]
    
    R --> Y[useContract Hook]
    R --> Z[Hash Utils]
    R --> AA[File Upload Handling]
    
    S --> AB[useContract Hook]
    S --> AC[Document Data Fetching]
    
    %% Context Layer Connections
    V --> AD[MetaMask Context]
    W --> AE[Contract ABI & Address]
    Y --> AF[Contract ABI & Address]
    
    %% Enhanced Styling for Clarity
    classDef layout fill:#f9f,stroke:#333,stroke-width:2px;
    classDef providers fill:#bbf,stroke:#333,stroke-width:2px;
    classDef hooks fill:#bfb,stroke:#333,stroke-width:2px;
    classDef page fill:#ff9,stroke:#333,stroke-width:2px;
    classDef components fill:#9f9,stroke:#333,stroke-width:2px;
    classDef deps fill:#9ff,stroke:#333,stroke-width:1.5px;
    classDef context fill:#f96,stroke:#333,stroke-width:1.5px;
    
    %% Apply Styles
    class A layout
    class B,C,D,E providers
    class F,G,H,I,J,K,L,M,N,O,P,Q,R,S hooks
    class T,U,V,W,X,Y,Z,AA,AB,AC deps
    class AD,AE,AF context
```

## Component Descriptions (Layered from Top to Bottom)

### Layer 4: UI Components (Top Layer)
- **FileUploader Component**: Handles file selection, drag-and-drop, and SHA-256 hash calculation
- **DocumentSigner Component**: Manages document signing with MetaMask and blockchain storage
- **DocumentVerifier Component**: Enables verification of document authenticity against blockchain records
- **DocumentHistory Component**: Displays list of all stored documents with their details
```mermaid
architecture-beta
    service user1(iconify:logos:file-import-twotone)
    service anvilA(iconify:logos:authy)

    user1:R --> L:anvilA
```

### Layer 3: Custom Hooks
```mermaid
architecture-beta
    service frontend(iconify:logos:nextjs)
    service backend(iconify:mdi:wallet)
    service blockchain(iconify:logos:ethereum)

    frontend:R --> L:backend
    backend:R --> L:blockchain
```
- **useFileHash Hook**: Custom hook for calculating file hashes (used by FileUploader)
- **useMetaMask Hook**: Custom hook for wallet connection and account management (used by DocumentSigner)
- **useContract Hook**: Custom hook for interacting with the smart contract (used by DocumentSigner, DocumentVerifier, DocumentHistory)
- **useQuery Hook**: React Query hook for data fetching and caching (provided by Query Client Provider)

### Layer 2: Context Providers
- **MetaMask Context**: Provides wallet state management to components via useMetaMask hook
- **QueryClientProvider**: Provides React Query state management for data fetching
- **ThemeProvider**: Handles light/dark theme switching for the application

### Layer 1: Configuration & Utilities (Base Layer)
- **Contract ABI & Address**: Smart contract interface and deployed address (used by useContract hook)
- **HashUtils**: Utility functions for cryptographic hashing (used by FileUploader, DocumentSigner, DocumentVerifier)
- **Ethers Configuration**: Web3 provider setup for blockchain interaction (used by useContract hook)
- **Icon Configuration**: lucide-react for consistent, lightweight icons throughout the application

```mermaid
architecture-beta
    service user(mdi:account)
    service anvil(iconify:mdi:wallet)

    user:R --> L:anvil
```

### Icon System Details
The project uses **lucide-react** for consistent, lightweight icons with MDI-style design principles:
- **File operations**: Upload, File, Hash icons
- **Status indicators**: CheckCircle, AlertCircle for success/error states
- **Loading states**: Loader2 for asynchronous operations
- **Security/actions**: Shield, PenTool, ExternalLink for security-related actions
- **Contextual info**: User, Clock, History, Wallet for user and transaction information
- **Benefits**: Tree-shakable imports, consistent stroke width, lightweight footprint
