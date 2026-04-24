# dApp Architecture Diagram

## System Overview with External Integrations

```mermaid
architecture-beta
    
    service titleGroup(plain)[System Overview with External Integrations]
    
    service layout(iconify:mdi:layout)
    service providers(iconify:mdi:connection)
    service metamask(iconify:mdi:wallet)
    service query(iconify:mdi:database)
    service theme(iconify:mdi:theme-light-dark)
    service hooks(iconify:mdi:hook)
    service page(iconify:mdi:web)
    service components(iconify:mdi:folder-multiple)
    service blockchain(iconify:logos:ethereum)
    service contracts(iconify:mdi:file-document)
    
    # Connections showing data flow
    layout:R --> D:providers
    providers:R --> D:metamask
    providers:R --> D:query
    providers:R --> D:theme
    
    hooks:R --> D:metamask
    hooks:R --> D:query
    
    page:R --> D:components
    page:R --> D:hooks
    providers:R --> D:page
    
    metamask:R --> D:blockchain
    contracts:R --> D:blockchain
    
    service user(iconify:mdi:account)
    service explorer(iconify:mdi:compass)
    service sign(iconify:mdi:signature-freehand)
    
    user:R --> D:layout
    user:R --> D:page
    page:R --> D:sign
    sign:R --> D:blockchain
    page:R --> D:explorer
```

## User Interaction Flow

```mermaid
sequenceDiagram
    title Document Signing and Verification Flow
    
    participant User
    participant FileUploader
    participant DocumentSigner
    participant MetaMask
    participant Blockchain
    participant DocumentVerifier
    
    User->>FileUploader: Upload file
    FileUploader->>HashUtils: Calculate SHA-256
    HashUtils-->>FileUploader: Return hash
    FileUploader-->>User: Display hash
    
    User->>DocumentSigner: Sign document
    DocumentSigner->>MetaMask: Request signature
    MetaMask->>User: Confirm signing
    User->>MetaMask: Approve
    MetaMask-->>DocumentSigner: Return signature
    DocumentSigner->>Blockchain: Store hash + signature
    Blockchain-->>DocumentSigner: Transaction confirmed
    
    User->>DocumentVerifier: Verify document
    DocumentVerifier->>HashUtils: Calculate hash
    DocumentVerifier->>Blockchain: Check records
    Blockchain-->>DocumentVerifier: Return document info
    DocumentVerifier-->>User: Display verification result
```

## Technology Stack

```mermaid
architecture-beta
    
    service titleGroup(plain)[Technology Stack]
    
    service react(iconify:logos:react)
    service nextjs(iconify:logos:nextjs)
    service typescript(iconify:logos:typescript)
    service tailwind(iconify:mdi:tailwind)
    service ethers(iconify:mdi:ethereum)
    service metamask(iconify:mdi:wallet)
    service reactquery(iconify:mdi:database-search)
    service lucide(iconify:mdi:lightning-bolt)
    
    react:D --> R:nextjs
    typescript:D --> R:react
    tailwind:D --> R:react
    ethers:D --> R:react
    metamask:D --> R:react
    reactquery:D --> R:react
    lucide:D --> R:react
```

## Component Dependencies

```mermaid
flowchart TB
    subgraph Frontend["Frontend (Next.js + React)"]
        subgraph Pages["Pages Layer"]
            Page["Home Page\n(app/page.tsx)"]
        end
        
        subgraph Components["UI Components Layer"]
            FU["FileUploader"]
            DS["DocumentSigner"]
            DV["DocumentVerifier"]
            DH["DocumentHistory"]
        end
        
        subgraph Hooks["Custom Hooks Layer"]
            UM["useMetaMask"]
            UC["useContract"]
            UF["useFileHash"]
        end
        
        subgraph Context["Context Providers"]
            MP["MetaMask.Provider"]
            QCP["QueryClientProvider"]
            TP["ThemeProvider"]
        end
        
        subgraph Utils["Utilities"]
            HU["HashUtils"]
            EU["EthersUtils"]
        end
        
        subgraph Config["Configuration"]
            ABI["Contract ABI"]
            ADR["Contract Address"]
            ICO["Icons (lucide-react)"]
        end
    end
    
    subgraph External["External Services"]
        BC["Ethereum\nBlockchain"]
        MM["MetaMask\nWallet"]
    end
    
    Page --> FU
    Page --> DS
    Page --> DV
    Page --> DH
    
    FU --> UM
    FU --> UF
    FU --> HU
    
    DS --> UM
    DS --> UC
    DS --> EU
    
    DV --> UC
    DV --> HU
    
    DH --> UC
    
    UM --> MP
    UC --> MP
    
    MP --> MM
    UC --> BC
    
    UM --> MM
    UC --> BC
```

## Data Flow Diagram

```mermaid
flowchart LR
    subgraph Client["Client Side"]
        subgraph UI["UI Components"]
            Upload["File Upload"]
            Sign["Sign Document"]
            Verify["Verify Document"]
            History["View History"]
        end
        
        subgraph Logic["Business Logic"]
            Hash["Hash Calculator"]
            Signer["Wallet Signer"]
            Verifier["Verification"]
            Fetcher["Data Fetcher"]
        end
        
        subgraph State["State Management"]
            MetaMask["MetaMask State"]
            Query["React Query"]
            Theme["Theme State"]
        end
    end
    
    subgraph Blockchain["Blockchain"]
        Contract["Smart Contract"]
        Nodes["Ethereum Nodes"]
    end
    
    Upload --> Hash
    Hash --> Signer
    Signer --> Contract
    Contract --> Nodes
    
    Verify --> Hash
    Hash --> Verifier
    Verifier --> Contract
    
    History --> Fetcher
    Fetcher --> Contract
    
    Signer -.-> MetaMask
    Fetcher -.-> Query
```

## Key Icons Used (Iconify Style)

| Category | Icons | Purpose |
|----------|------|---------|
| File Operations | `Upload`, `File`, `Hash` | File handling |
| Status | `CheckCircle`, `AlertCircle` | Success/Error states |
| Loading | `Loader2` | Loading indicators |
| Security | `Shield`, `PenTool`, `Signature` | Security features |
| User | `User`, `Wallet`, `Account` | User interactions |
| Time | `Clock`, `History` | Timestamps/history |
| Navigation | `ExternalLink`, `Compass` | External links |
| Theme | `ThemeLightDark` | Theme switching |
| Database | `Database`, `DatabaseSearch` | Data operations |
| Connection | `Connection` | Provider connections |