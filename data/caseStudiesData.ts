export interface CaseStudyStat {
  value: string
  label: string
}

export interface TechChoice {
  name: string
  role: string
  reason: string
}

export interface CaseStudySection {
  title: string
  subtitle: string
  content: string[]
  codeSnippet?: {
    language: string
    code: string
    caption: string
  }
}

export interface SystemSpec {
  label: string
  value: string
  note: string
}

export interface CaseStudy {
  slug: string
  title: string
  tagline: string
  subtitle: string
  year: string
  category: string
  status: 'live' | 'finalist' | 'wip' | 'shipped'
  statusLabel: string
  statusNote?: string
  client?: string
  role?: string
  license?: string
  liveUrl?: string
  repoUrl?: string
  thumbnail?: string | null
  mobileThumbnail?: string | null
  overview: string
  altOverview?: string
  themes?: string[]
  highlights?: {
    title: string
    detail: string
  }[]
  stats: CaseStudyStat[]
  systemSpecs?: SystemSpec[]
  codeSnippet?: {
    language: string
    caption: string
    code: string
  }
  lessonsLearned?: string[]
  roadmap?: string[]
  problem: string
  solution: string
  architecture: {
    overview: string
    diagram?: string
    monorepo?: {
      path: string
      description: string
    }[]
    steps: {
      number: string
      title: string
      description: string
    }[]
  }
  techStack: TechChoice[]
  engineeringChallenges: {
    challenge: string
    solution: string
  }[]
  keyFeatures: string[]
  results: string
  outcomes?: string[]
}

export const caseStudies: Record<string, CaseStudy> = {
  arbitrage: {
    slug: 'arbitrage',
    title: 'Arbitrage',
    tagline: 'REAL-TIME CRYPTO PRICE INTELLIGENCE ENGINE',
    subtitle: 'High-frequency cross-exchange anomaly detection with sub-second alert latency across serverless edge workers.',
    year: '2025',
    category: 'Web · FinTech',
    status: 'live',
    statusLabel: 'Live',
    liveUrl: 'https://arbitrage-henna.vercel.app',
    repoUrl: 'https://github.com/AdityaKumar1511/arbitrage',
    thumbnail: null,
    overview:
      'Arbitrage is a real-time crypto price intelligence and monitoring platform designed to eliminate the latency bottleneck in spotting cross-exchange spreads. By running lightweight edge cron workers and scraping 50+ digital assets across top decentralized and centralized exchanges, Arbitrage flags price anomalies and dispatches instant push notifications and emails before margins decay.',
    stats: [
      { value: '50+', label: 'Assets Monitored' },
      { value: '<1s', label: 'Alert Latency' },
      { value: '24/7', label: 'Continuous Uptime' },
      { value: '100%', label: 'Free Tier Available' }
    ],
    problem:
      'Cryptocurrency assets trade across dozens of fragmented exchanges simultaneously. When volatility spikes, order-book latency causes brief price divergences. For individual traders, monitoring hundreds of currency pairs across separate APIs is impossible without expensive enterprise terminal subscriptions or complex self-hosted bot infrastructure.',
    solution:
      'Built a cloud-native, serverless scanner that pulls real-time order books, normalizes raw price feeds, runs rolling variance analysis, and fires webhook alerts to users within milliseconds of detecting actionable spreads.',
    architecture: {
      overview:
        'A micro-edge architecture leveraging Vercel Edge Functions, Firecrawl web data extraction, Supabase real-time database, and Resend high-throughput email pipeline.',
      steps: [
        {
          number: '01',
          title: 'Edge Price Ingestion',
          description:
            'Edge functions poll and extract order books and price endpoints across 50+ assets on a continuous sub-second heartbeat.'
        },
        {
          number: '02',
          title: 'Spread & Anomaly Detection',
          description:
            'A lightweight volatility filter calculates dynamic fee-adjusted arbitrage spreads, discarding low-liquidity outliers.'
        },
        {
          number: '03',
          title: 'Persistent Real-Time Sync',
          description:
            'Normalized tickers stream into Supabase PostgreSQL with real-time websocket subscribers receiving live updates.'
        },
        {
          number: '04',
          title: 'Automated Alert Dispatch',
          description:
            'When a configured profit threshold is crossed, Resend triggers targeted email alerts delivered directly to traders.'
        }
      ]
    },
    techStack: [
      {
        name: 'Next.js 15 (App Router)',
        role: 'Frontend & Edge API Routes',
        reason: 'Server-side streaming, ultra-fast initial page loads, and native integration with Vercel edge runtime.'
      },
      {
        name: 'Supabase (PostgreSQL)',
        role: 'Data Persistence & Real-time WebSockets',
        reason: 'Row-level security, instant real-time change-data-capture subscriptions, and high-performance querying.'
      },
      {
        name: 'Firecrawl',
        role: 'Resilient Web Extraction Engine',
        reason: 'Bypasses rate limiting and CAPTCHAs to scrape exchange public ticker interfaces reliably without API keys.'
      },
      {
        name: 'Resend',
        role: 'Transactional Email Dispatcher',
        reason: 'Sub-500ms SMTP delivery guarantee with developer-first React email templating.'
      },
      {
        name: 'Vercel Edge Network',
        role: 'Global CDN & Serverless Compute',
        reason: 'Distributes scraper workers close to exchange API regions for minimal round-trip latency.'
      }
    ],
    engineeringChallenges: [
      {
        challenge: 'Exchange API Rate Limiting & Blocking',
        solution:
          'Implemented an intelligent rotating query pool with exponential backoff and localized edge caching to stay well under exchange threshold limits while preserving freshness.'
      },
      {
        challenge: 'Alert Delivery Latency During High Volatility',
        solution:
          'Separated detection from notification queues using background async task workers, ensuring notification bursts never block the primary price scanning cycle.'
      }
    ],
    keyFeatures: [
      'Live ticker tracking for 50+ cryptocurrency pairs with real-time order-book spread comparison',
      'Custom user price thresholds with instant email dispatch via Resend',
      'Dynamic fee calculation accounting for gas, exchange maker/taker fees, and slippage',
      'Zero-latency browser sync using Supabase PostgreSQL change subscriptions',
      'Responsive dark-mode UI designed for quick market scans and live portfolio tracking'
    ],
    results:
      'Arbitrage has tracked over 50 assets around the clock with zero unscheduled downtime, processing hundreds of price updates per minute with alert delivery consistently under 1 second.',
    systemSpecs: [
      { label: 'INGESTION CADENCE', value: 'Sub-second', note: 'Edge workers poll top pairs continuously' },
      { label: 'DATA LAYER', value: 'Postgres CDC', note: 'Supabase realtime websocket broadcast' },
      { label: 'ALERT CHANNEL', value: 'Resend API', note: 'Async queue decoupled from scanner loop' },
      { label: 'FAILURE POLICY', value: 'Backoff + Cache', note: 'Graceful fallback on upstream rate-limits' },
    ],
    codeSnippet: {
      language: 'typescript',
      caption: 'Fee-adjusted spread filter running on edge workers before dispatching async alerts',
      code: `export function evaluateSpread(bid: Quote, ask: Quote, minNetBps = 35) {
  const grossBps = ((bid.price - ask.price) / ask.price) * 10_000;
  const feeBps = (bid.takerFeeBps ?? 10) + (ask.takerFeeBps ?? 10);
  const netBps = grossBps - feeBps;

  if (netBps < minNetBps || Math.min(bid.depthUsd, ask.depthUsd) < 1_000) {
    return null;
  }

  return { symbol: bid.symbol, netBps: Number(netBps.toFixed(2)), triggeredAt: Date.now() };
}`,
    },
    lessonsLearned: [
      'Decoupling alert dispatch from the hot price-polling path prevents SMTP bursts from delaying anomaly detection.',
      'Filtering thin-liquidity quotes upfront cuts false-positive notifications dramatically during sudden market wicks.',
      'Next iteration: WebSocket direct order-book streaming for sub-100ms delta computation across CEX/DEX pairs.',
    ],
  },

  nexusforce: {
    slug: 'nexusforce',
    title: 'NexusForce',
    tagline: 'DECENTRALIZED TRUSTLESS ESCROW WITH DAO TRIBUNAL',
    subtitle: 'Smart contract escrow protocol featuring Chainlink VRF juror selection and IPFS evidence anchoring.',
    year: '2024',
    category: 'Blockchain · Web3',
    status: 'shipped',
    statusLabel: 'Shipped',
    liveUrl: 'https://nexus-force.vercel.app',
    repoUrl: 'https://github.com/AdityaKumar1511/nexusforce',
    thumbnail: null,
    overview:
      'NexusForce is a Web3 trustless escrow platform that resolves freelance, peer-to-peer commerce, and digital asset transaction disputes without centralized gatekeepers. By utilizing Solidity smart contracts, Chainlink Verifiable Random Function (VRF) for tamper-proof jury selection, and IPFS for immutable evidence anchoring, NexusForce ensures funds are only released upon cryptographic consensus.',
    stats: [
      { value: '0', label: 'Central Authority' },
      { value: 'VRF', label: 'Chainlink Randomness' },
      { value: 'IPFS', label: 'Evidence Storage' },
      { value: '100%', label: 'On-Chain Verifiable' }
    ],
    problem:
      'Traditional online escrow services charge steep fees (3% to 10%), retain unilateral custody of funds, and resolve disputes through opaque internal arbitration that often favors corporate clients over independent creators and developers.',
    solution:
      'Created an autonomous escrow protocol where buyers and sellers lock funds into smart contracts. If a dispute occurs, a decentralized jury is chosen using verifiable on-chain randomness, evidence is reviewed on IPFS, and staked juror votes programmatically release or return the collateral.',
    architecture: {
      overview:
        'A full EVM-compatible decentralization stack pairing Solidity multi-sig contracts with Chainlink VRF, IPFS distributed storage, and Wagmi wallet connections.',
      steps: [
        {
          number: '01',
          title: 'Deal Creation & Collateral Lock',
          description:
            'Buyer locks payment and seller locks commitment stake into an immutable smart contract escrow.'
        },
        {
          number: '02',
          title: 'Evidence Anchoring on IPFS',
          description:
            'Deliverables, invoices, and communication logs are cryptographically hashed and pinned to IPFS.'
        },
        {
          number: '03',
          title: 'VRF Juror Selection',
          description:
            'Upon dispute escalation, Chainlink VRF selects unbiased staked jurors with mathematical unpredictability.'
        },
        {
          number: '04',
          title: 'Consensus & Fund Release',
          description:
            'Jurors cast blinded votes; smart contract automatically tallies verdicts and disburses funds to the winning party.'
        }
      ]
    },
    techStack: [
      {
        name: 'Solidity',
        role: 'Smart Contract Protocol',
        reason: 'Implements trustless multi-sig fund holding, juror staking, and programmatic verdict execution.'
      },
      {
        name: 'Chainlink VRF',
        role: 'Verifiable On-Chain Randomness',
        reason: 'Guarantees provably fair and unmanipulable juror selection that cannot be gamed by miners or participants.'
      },
      {
        name: 'IPFS & Pinata',
        role: 'Decentralized Evidence Storage',
        reason: 'Tamper-proof, distributed storage of project briefs, dispute claims, and work artifacts.'
      },
      {
        name: 'Wagmi & Viem',
        role: 'Web3 React Integration',
        reason: 'Type-safe Ethereum interactions, wallet connectors (MetaMask, WalletConnect, Coinbase), and contract reads/writes.'
      },
      {
        name: 'Firebase',
        role: 'Off-Chain Metadata Cache',
        reason: 'Fast indexing of user profiles, transaction history, and push notifications for juror summons.'
      }
    ],
    engineeringChallenges: [
      {
        challenge: 'Preventing Juror Collusion & Sybil Attacks',
        solution:
          'Enforced economic staking where jurors must lock tokens to participate. Dishonest or minority colluders risk slashing, while unanimous or majority consensus rewards honest jurors.'
      },
      {
        challenge: 'Gas Optimization During Dispute Spikes',
        solution:
          'Utilized packed structs and bitmap vote counters in Solidity to reduce gas costs per transaction by over 42% compared to standard ERC escrow implementations.'
      }
    ],
    keyFeatures: [
      'Non-custodial escrow contracts with programmatic multi-sig fund settlement',
      'Provably random jury selection powered by Chainlink VRF v2',
      'Immutable dispute evidence submission anchored directly to IPFS hashes',
      'Staking mechanism incentivizing honest juror adjudication with token yield',
      'Seamless multi-wallet Web3 authentication with real-time transaction state feedback'
    ],
    results:
      'Successfully deployed on EVM testnets with zero custodial vulnerabilities, handling dozens of simulated arbitration rounds with 100% deterministic payout execution.',
    systemSpecs: [
      { label: 'CUSTODY MODEL', value: 'Non-custodial', note: 'Funds locked in immutable EVM escrow contract' },
      { label: 'JUROR SELECTION', value: 'Chainlink VRF v2', note: 'Cryptographically verifiable randomness' },
      { label: 'EVIDENCE LAYER', value: 'IPFS CIDs', note: 'Content-addressed hashes stored on-chain' },
      { label: 'GAS SAVINGS', value: '-42% Gas', note: 'Packed structs and bitmap vote tallies' },
    ],
    codeSnippet: {
      language: 'solidity',
      caption: 'Verifiable VRF callback assigning unbiased staked jurors without centralized selection',
      code: `function fulfillRandomWords(uint256 requestId, uint256[] memory randomWords) internal override {
  uint256 disputeId = vrfRequestToDispute[requestId];
  Dispute storage d = disputes[disputeId];
  uint256 poolLen = stakedJurors.length;

  for (uint256 i = 0; i < JURY_SIZE; i++) {
    uint256 seed = uint256(keccak256(abi.encode(randomWords[0], i)));
    address juror = stakedJurors[seed % poolLen];
    d.assignedJurors.push(juror);
  }
  d.state = DisputeState.VOTING;
}`,
    },
    lessonsLearned: [
      'Packing dispute state flags and juror bitmaps into single 256-bit storage slots slashed settlement gas overhead.',
      'Economic slashing incentives are essential so jurors cannot profitably rubber-stamp disputes without reviewing IPFS evidence.',
      'Next iteration: Commit-reveal ballot hashing to eliminate last-voter herding before tally finalization.',
    ],
  },

  dispatchr: {
    slug: 'dispatchr',
    title: 'Dispatchr',
    tagline: 'SELF-HOSTED RESEND-STYLE TRANSACTIONAL EMAIL API WITH MULTI-TENANT BYO-SMTP',
    subtitle: 'Self-hosted, open-source, Resend-style transactional email API with multi-tenant BYO-SMTP.',
    year: '2026',
    category: 'Open Source · Email API',
    status: 'live',
    statusLabel: 'Open Source · MIT',
    statusNote: 'Deployed & Open Source (MIT) — Live UI on Vercel; VPS/Docker Compose recommended for unrestricted SMTP sending',
    client: 'Open Source (MIT)',
    role: 'Solo Full-Stack Developer',
    license: 'MIT',
    liveUrl: 'https://dispatchr-mauve.vercel.app/',
    repoUrl: 'https://github.com/AdityaKumar1511/dispatchr',
    thumbnail: '/projects/dispatchr-desktop.jpg',
    mobileThumbnail: '/projects/dispatchr-mobile.jpg',
    overview:
      'Dispatchr is a self-hosted, open-source transactional email API that gives developers a Resend-style REST workflow on infrastructure they own. Each workspace connects its own encrypted SMTP relay (AES-256-GCM), verifies sending domains via DNS TXT records, and tracks deliveries through a live Next.js dashboard. It decouples fast HTTP intake from durable async delivery using PostgreSQL and pg-boss, complete with idempotent retries, rate limiting, and HMAC-signed webhooks.',
    altOverview:
      'Built as a full-stack TypeScript monorepo, Dispatchr separates API validation, database-backed job queuing, SMTP dispatch, and multi-tenant observability into independent services. The platform prioritizes security and reliability: atomic Postgres Idempotency-Key claiming, dual per-key/per-team rate limiting, SSRF-hardened webhook and SMTP connections, and fail-closed domain verification. It ships with Docker Compose for self-hosting, a cloud-ready dashboard/API split, and a zero-dependency TypeScript SDK (dispatchr-sdk).',
    themes: [
      'Developer Tools / Infrastructure',
      'Full-Stack SaaS (Multi-Tenant)',
      'Backend Systems & Distributed Queues',
      'Application Security',
      'Open Source (MIT)',
    ],
    highlights: [
      {
        title: 'Multi-tenant BYO-SMTP (Encrypted at Rest)',
        detail:
          'Every workspace brings its own SMTP relay (Brevo, Resend, Mailgun, Gmail, etc.), encrypted with AES-256-GCM (ENCRYPTION_KEY) and verified via a live connection test, with global fallback disabled by default.',
      },
      {
        title: 'Atomic Idempotency & Durable Queue',
        detail:
          'POST /emails validates payloads, claims Idempotency-Key atomically inside a Postgres transaction with a SHA-256 request hash (409 on mismatch), and hands sending off to a pg-boss worker with backoff retries.',
      },
      {
        title: 'Hardened Webhooks & DNS Ownership Verification',
        detail:
          'Real _dispatchr.<domain> TXT DNS checks gate sending, while delivery events trigger HMAC-SHA256–signed webhooks with DNS-resolved IP pinning, SSRF blocking, delivery logs, and one-click replay.',
      },
    ],
    stats: [
      { value: '56 / 56', label: 'Passing Tests (10 Suites)' },
      { value: '7', label: 'Monorepo Workspaces' },
      { value: '28', label: 'REST & Tracking Endpoints' },
      { value: '8', label: 'Dashboard Pages' },
      { value: '5', label: 'Drizzle SQL Migrations' },
      { value: '0', label: 'SDK Runtime Dependencies' },
      { value: '5', label: 'Delivery Attempts w/ Backoff' },
      { value: '35', label: 'Git Commits Through Launch' },
    ],
    problem:
      'Hosted transactional email APIs charge per message and keep sending infrastructure, logs, and credentials behind vendor-controlled systems. Running a reliable multi-tenant alternative yourself introduces real backend hazards: duplicate API retries causing double-sends, tenant SMTP secrets leaking or falling back to host credentials, SSRF against user-supplied webhook URLs and SMTP hosts, spoofed sending domains, and rate-limit bypasses across keys.',
    solution:
      'Built as a full-stack TypeScript monorepo, Dispatchr separates API validation, database-backed job queuing, SMTP dispatch, and multi-tenant observability into independent services. The platform prioritizes security and reliability: atomic Postgres Idempotency-Key claiming, dual per-key/per-team rate limiting, SSRF-hardened webhook and SMTP connections, and fail-closed domain verification. It ships with Docker Compose for self-hosting, a cloud-ready dashboard/API split, and a zero-dependency TypeScript SDK (dispatchr-sdk).',
    architecture: {
      overview:
        'A 7-workspace pnpm monorepo cleanly separates HTTP intake, durable pg-boss background processing, database schema/crypto helpers, SMTP transport, SSRF-safe webhook delivery, the Next.js 15 dashboard, and the zero-dependency dispatchr-sdk client.',
      diagram: `Client / SDK / curl
   │  POST /emails (Bearer re_... + Idempotency-Key)
   ▼
Hono REST API ──► Postgres (validate, rate-limit, atomic idempotency, emails, domains)
   │                    │
   │  enqueue job       ▼
   └────────────► pg-boss Queue ──► Worker Service
                                      ├── Decrypts workspace BYO-SMTP (AES-256-GCM)
                                      ├── Sends MIME email (retries: 30s → 2m → 10m → 1h)
                                      ├── Writes email_events & status to Postgres
                                      └── Enqueues HMAC-signed webhook (SSRF-safe delivery)

Next.js Dashboard (Better Auth / GitHub OAuth)
   └── Manages workspaces, roles, BYO-SMTP, DNS TXT verification, keys, webhooks & live logs`,
      monorepo: [
        { path: 'apps/api', description: 'Hono REST API, rate limiting, DNS verification & tracking routes' },
        { path: 'apps/worker', description: 'pg-boss email dispatch & webhook delivery workers' },
        { path: 'apps/dashboard', description: 'Next.js 15 UI, auth, landing page & workspace API routes' },
        { path: 'packages/db', description: 'Drizzle schema, AES-256-GCM crypto helper, migrations & seed' },
        { path: 'packages/providers', description: 'EmailProvider abstraction & Nodemailer SMTP transport' },
        { path: 'packages/webhooks', description: 'HMAC signing & SSRF-protected webhook HTTP client' },
        { path: 'packages/sdk', description: 'Zero-dependency dispatchr-sdk TypeScript client (4.3 kB packed)' },
      ],
      steps: [
        {
          number: '01',
          title: 'Validated Intake & Atomic Idempotency',
          description:
            'POST /emails validates payloads with Zod, enforces per-key and per-team sliding-window rate limits, and atomically claims Idempotency-Key inside a Postgres transaction with a SHA-256 request hash (409 on mismatch).',
        },
        {
          number: '02',
          title: 'Durable pg-boss Queuing',
          description:
            'Persisted email rows enqueue directly into pg-boss on PostgreSQL 16 (zero Redis dependency), supporting scheduled_at sends with cancellation before worker pickup.',
        },
        {
          number: '03',
          title: 'Encrypted BYO-SMTP Dispatch',
          description:
            'The worker checks suppression lists, re-validates the SMTP host against SSRF rules, decrypts the workspace relay (AES-256-GCM), and sends MIME mail with up to 5 attempts (30s → 2m → 10m → 1h backoff).',
        },
        {
          number: '04',
          title: 'Events, Tracking & Signed Webhooks',
          description:
            'Every state change writes email_events to Postgres, powering live polling across 8 dashboard pages, open/click tracking routes (/t/o/:id.gif, /t/c/:id), and HMAC-SHA256 webhooks with DNS IP pinning and one-click replay.',
        },
      ],
    },
    techStack: [
      {
        name: 'TypeScript 5.8 · SQL · HTML/CSS',
        role: 'Languages',
        reason: 'Strict end-to-end typing across all 7 workspaces with 5 versioned Drizzle PostgreSQL SQL migrations (0000–0004).',
      },
      {
        name: 'Next.js 15 · React · Tailwind CSS v4 · Better Auth',
        role: 'Frontend & Auth',
        reason: 'App Router dashboard across 8 pages with GitHub & Google OAuth (zero personal SMTP needed in OAuth-only mode) and @layer-safe Tailwind v4 styling.',
      },
      {
        name: 'Hono (Node.js 22+) · Zod',
        role: 'Backend API',
        reason: 'Fast, lightweight REST API covering 28 REST & tracking endpoints with strict payload validation, rate limiting, and DNS verification routes.',
      },
      {
        name: 'PostgreSQL 16 · pg-boss · Drizzle ORM',
        role: 'Queue & Database',
        reason: 'Single durable source of truth handling transactional idempotency, relational state, and retryable background queues without requiring Redis.',
      },
      {
        name: 'Nodemailer · node:crypto · node:dns/promises',
        role: 'Email & Security',
        reason: 'BYO-SMTP MIME transport paired with AES-256-GCM credential encryption, SHA-256 API key/request hashing, HMAC-SHA256 webhook signing, and real TXT DNS verification.',
      },
      {
        name: 'pnpm Workspaces · Vitest · Docker Compose · GitHub Actions',
        role: 'Tooling & DevOps',
        reason: 'Full CI verifying lint, build, strict typechecks, UTF-8 BOM checks, and 56/56 passing tests (api: 25, webhooks: 17, worker: 14). Deployed via Vercel, Neon, and Render.',
      },
    ],
    engineeringChallenges: [
      {
        challenge: 'Duplicate API retries & race conditions',
        solution:
          'Wrapped Idempotency-Key claim + SHA-256 request hash check + emails insert inside a single Postgres transaction using ON CONFLICT DO NOTHING. Simultaneous duplicate calls serialize on the unique index; matching retries replay the original response and mismatched payloads return 409.',
      },
      {
        challenge: 'Multi-tenant credential safety (BYO-SMTP)',
        solution:
          'Encrypted SMTP passwords with AES-256-GCM (v1:<iv>:<tag>:<ciphertext>) using a shared ENCRYPTION_KEY, never returned them via API, and set ALLOW_GLOBAL_SMTP_FALLBACK=false so tenants never fall back to host .env credentials.',
      },
      {
        challenge: 'SSRF risks in webhooks & user-supplied SMTP hosts',
        solution:
          'Validated URLs/hosts, resolved DNS, blocked private/loopback/link-local IP ranges, pinned resolved IPs for webhook delivery (re-validating redirects), and re-checked SMTP hosts at save, test, and worker send time to reduce DNS-rebinding risk.',
      },
      {
        challenge: 'Preventing unverified signups & rate-limit bypass',
        solution:
          'Added GitHub/Google OAuth with optional OAuth-only mode (zero personal SMTP needed for auth), plus dual sliding-window rate limits per API key and per team so creating extra keys cannot bypass quotas.',
      },
      {
        challenge: 'Domain ownership spoofing',
        solution:
          'Defaulted new domains to pending in strict mode (ALLOW_UNVERIFIED_DOMAINS=false) and implemented real TXT lookups via node:dns/promises checking for dispatchr-verify=<token> at _dispatchr.<domain>.',
      },
      {
        challenge: 'Zero-cost cloud deployment & DNS/SMTP constraints',
        solution:
          'Combined API + worker into one Docker image (Dockerfile.render) with automatic migration startup (scripts/start-combined.mjs), documented Render free-tier SMTP port 25/465/587 restrictions transparently, and shipped docker-compose.prod.yml for unrestricted VPS self-hosting.',
      },
      {
        challenge: 'Post-DATA SMTP connection drops (known edge case)',
        solution:
          'Currently treated like normal errors (retried up to 5 total attempts with lastError logged). Planned next step: pin a stable Message-ID per email row before sending and pause post-DATA drops in an explicit uncertain status for owner review.',
      },
      {
        challenge: 'Tailwind v4 CSS cascade conflicts',
        solution:
          'Wrapped base element resets in @layer base and component classes in @layer components after diagnosing unlayered rules overriding utility classes on buttons and search inputs.',
      },
    ],
    keyFeatures: [
      'Resend-Style Sending API: from, to, cc, bcc, reply_to, subject, html, text, custom headers, tags, and base64 attachments up to 45 MB body limit.',
      'Scheduled Sends: Schedule emails via scheduled_at with cancellation before worker pickup.',
      'Per-Workspace BYO-SMTP: Encrypted AES-256-GCM credential storage with live connection testing and global fallback disabled by default.',
      'DNS TXT Verification & Tracking Toggles: Real _dispatchr.<domain> TXT ownership checks plus per-domain open/click tracking controls.',
      'Scoped API Keys: Full or sending permissions stored strictly as SHA-256 hashes (plaintext shown once at creation).',
      'Multi-User Team Workspaces: Role-based access control supporting owner, admin, and member roles.',
      'Dual Sliding-Window Rate Limiting: Enforced both per API key and per team so extra keys cannot bypass quotas.',
      'Suppression Lists: Checked automatically before every SMTP dispatch.',
      'HMAC-Signed Webhooks: Secret rotation, SSRF-safe DNS-pinned HTTP delivery, delivery history, and one-click manual replay.',
      'Open & Click Tracking: Approximate open pixel (/t/o/:id.gif) and click redirect (/t/c/:id) routes.',
      'Sandboxed Previews & Live Dashboard: Isolated HTML previews (<iframe sandbox="">) and real-time polling across 8 dashboard pages.',
    ],
    results:
      'Shipped a complete, MIT-licensed, self-hostable multi-tenant email platform from scratch as a clean TypeScript monorepo — passing 56/56 unit & integration tests across 10 suites, CI lint/build/typecheck/UTF-8 BOM validation across all 7 workspaces, and deployed live on Vercel, Neon, and Render.',
    outcomes: [
      'Shipped a complete, MIT-licensed, self-hostable multi-tenant email platform from scratch as a clean TypeScript monorepo.',
      'Deployed a live, responsive web dashboard and API (Neon + Render + Vercel) with GitHub OAuth sign-in and automated GitHub Actions CI (56/56 tests, lint, build, strict typecheck, and UTF-8 BOM validation).',
      'Documented real-world infrastructure trade-offs honestly (free-tier SMTP port restrictions, cold starts, and at-least-once SMTP retry semantics).',
      'Prepared a zero-dependency TypeScript SDK (dispatchr-sdk — 4.3 kB packed / 14.4 kB unpacked) synced with the live API endpoints and ready to publish to npm.',
    ],
    systemSpecs: [
      { label: 'TEST SUITE', value: '56 / 56 Pass', note: 'api: 25 · webhooks: 17 · worker: 14 (10 suites)' },
      { label: 'API SURFACE', value: '28 Endpoints', note: 'REST + tracking routes (+ dashboard session API)' },
      { label: 'SDK PACKAGE', value: '0 Runtime Deps', note: 'dispatchr-sdk (4.3 kB packed / 14.4 kB unpacked)' },
      { label: 'RETRY POLICY', value: '5 Attempts', note: 'Exponential backoff: 30s → 2m → 10m → 1h' },
    ],
    codeSnippet: {
      language: 'typescript',
      caption: 'Send an idempotent transactional email with the Dispatchr REST API',
      code: `const res = await fetch('https://api.yourdomain.com/emails', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer re_' + process.env.DISPATCHR_API_KEY,
    'Idempotency-Key': 'welcome-user-1042',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    from: 'hello@yourdomain.com',
    to: ['user@example.com'],
    subject: 'Welcome to Dispatchr',
    html: '<p>Your workspace is ready.</p>',
  }),
})

const email = await res.json()
// { id, status: 'queued', ... }`,
    },
    lessonsLearned: [
      'Transactional idempotency in Postgres (ON CONFLICT DO NOTHING + SHA-256 request hash) eliminates race-condition double sends without extra coordination services.',
      'Distributed SMTP failure semantics require honesty around at-least-once delivery vs. post-DATA uncertain states.',
      'SSRF defense demands DNS resolution checks plus IP pinning at webhook delivery and re-checks on SMTP save, test, and send to mitigate DNS rebinding.',
      'Multi-tenant secret encryption (AES-256-GCM) should fail closed with global SMTP fallback disabled by default.',
      'Tailwind v4 cascade specificity requires wrapping base resets in @layer base so utility classes keep winning.',
    ],
    roadmap: [
      'Pin stable Message-ID per email row + explicit uncertain status for post-DATA SMTP drops',
      'Optional HTTP email provider adapter (Resend / Brevo REST over port 443) for hosts blocking SMTP ports',
      'Publish dispatchr-sdk to npm',
      'Optional team invite email flow & Open Graph preview image',
    ],
  },

  dwell: {
    slug: 'dwell',
    title: 'Dwell',
    tagline: 'DOCUMENT TRACKING AND READING ANALYTICS',
    subtitle: 'Share a PDF through a trackable link and see who opened it, which pages they read and how long they spent on each.',
    year: '2026',
    category: 'Web · Analytics',
    status: 'shipped',
    statusLabel: 'Shipped',
    repoUrl: 'https://github.com/AdityaKumar1511/Dwell',
    thumbnail: null,
    overview:
      'When you send a resume or proposal, you never find out whether it was opened, how far the reader got, or which pages held their attention. Dwell fixes that. You upload a PDF and generate a unique tracked link for each recipient. When someone opens the link, they get a clean in-browser viewer with no login required. While they read, Dwell records per-page engagement, such as time spent, pages viewed and how far they scrolled. You watch it all on a live dashboard, so you know when a recruiter opens your resume and which pages they actually read before following up.',
    stats: [
      { value: '0', label: 'Logins for Recipients' },
      { value: 'Per-Page', label: 'Reading Time' },
      { value: 'Live', label: 'Dashboard Feed' },
      { value: 'RLS', label: 'Data Isolation' }
    ],
    problem:
      'When you send a resume, proposal or portfolio PDF, you get no signal about what happened next. You do not know if it was opened, how far the reader got, or which pages held their attention, so it is hard to know when and how to follow up.',
    solution:
      'Built Dwell to turn any PDF into a tracked link. Recipients open a clean in-browser viewer with no login. While they read, Dwell records per-page time, pages reached and scroll depth. The owner watches opens and reading activity on a live dashboard, with per-document and per-link analytics.',
    architecture: {
      overview:
        'The owner uploads a PDF to Supabase Storage and a document record is created. A tracked link creates a unique slug tied to the document. When a recipient opens /v/[slug], the viewer loads the PDF and sends engagement events (page viewed, time on page) to the backend. Events are stored in Postgres, and the dashboard subscribes to them for the live feed and aggregates them into analytics.',
      steps: [
        {
          number: '01',
          title: 'Upload and Document Library',
          description:
            'The owner signs in, uploads a PDF to Supabase Storage and gets a document record. Row-level security isolates each user\'s documents.'
        },
        {
          number: '02',
          title: 'Trackable Link Generation',
          description:
            'The owner creates a unique short link (/v/[slug]) per recipient or per send, so each open can be tied to a specific link.'
        },
        {
          number: '03',
          title: 'Public Viewer and Event Capture',
          description:
            'Recipients open the link with no account. The viewer sends batched engagement events as they read, such as page viewed and time on page.'
        },
        {
          number: '04',
          title: 'Live Dashboard and Analytics',
          description:
            'Events are stored in Postgres. The dashboard subscribes through Supabase Realtime for the live feed and aggregates the data per document and per link.'
        }
      ]
    },
    techStack: [
      {
        name: 'Next.js (App Router)',
        role: 'App and Viewer',
        reason: 'Serves the dashboard, the public viewer route and the backend in one codebase.'
      },
      {
        name: 'React + Tailwind',
        role: 'UI Layer',
        reason: 'Fast component work for the document library, viewer and analytics views.'
      },
      {
        name: 'Supabase Auth',
        role: 'Authentication',
        reason: 'Handles owner sign-in so the public recipient viewer can stay login-free.'
      },
      {
        name: 'Supabase Postgres + RLS',
        role: 'Database and Isolation',
        reason: 'Row-level security keeps each owner\'s documents and events private while the public viewer only exposes what a link allows.'
      },
      {
        name: 'Supabase Storage',
        role: 'PDF Storage',
        reason: 'Stores uploaded PDFs and serves them to the viewer.'
      },
      {
        name: 'Supabase Realtime',
        role: 'Live Updates',
        reason: 'Pushes new opens and reading events to the dashboard as they happen.'
      },
      {
        name: 'Vercel',
        role: 'Deployment',
        reason: 'Simple, fast hosting for the Next.js app.'
      }
    ],
    engineeringChallenges: [
      {
        challenge: 'Accurate Time-on-Page',
        solution:
          'Tracked page visibility and window focus so idle or background tabs do not inflate reading time.'
      },
      {
        challenge: 'Public Viewer vs. Private Data',
        solution:
          'Row-level security keeps owners\' data locked down, while the /v/[slug] route stays open to anyone holding the link and only exposes what that link allows.'
      },
      {
        challenge: 'Event Volume During Reads',
        solution:
          'Batched engagement events instead of firing one request per interaction, which keeps writes light and the viewer smooth.'
      },
      {
        challenge: 'Building a Full Stack in Phases',
        solution:
          'Split the build into foundation, links and viewer, engagement tracking, then dashboard, so each phase worked before the next began.'
      }
    ],
    keyFeatures: [
      'Auth and document library: sign in and upload PDFs, with each user\'s documents isolated by Postgres row-level security',
      'Trackable links: a unique short link (/v/[slug]) per recipient or per send, so you know which link was opened',
      'Public PDF viewer: recipients read the document in the browser with no account needed',
      'Per-page engagement tracking: time spent on each page, pages reached and completion, recorded as the recipient reads',
      'Live dashboard: a real-time feed of opens and reading activity, plus per-document and per-link analytics',
      'Privacy-aware design: owner data is protected by RLS, and the public viewer only exposes what a link allows'
    ],
    results:
      'Dwell turns static PDFs into live reading signals. Owners can see when a document is opened, which pages hold attention and how long readers spend, and follow up based on real reading activity instead of guesswork.',
    systemSpecs: [
      { label: 'FRONTEND', value: 'Next.js App Router', note: 'Dashboard, public viewer and backend in one app' },
      { label: 'DATA ISOLATION', value: 'Postgres RLS', note: 'Each owner\'s documents and events stay private' },
      { label: 'LIVE UPDATES', value: 'Supabase Realtime', note: 'Pushes opens and reading events to the dashboard' },
      { label: 'TRACKED LINKS', value: '/v/[slug]', note: 'One unique link per recipient or per send' }
    ],
    codeSnippet: {
      language: 'typescript',
      caption: 'Batched engagement events sent from the public viewer as a page is read',
      code: `type EngagementEvent = {
  page: number
  msOnPage: number
  maxScroll: number
}

function flush(events: EngagementEvent[]) {
  if (events.length === 0) return
  navigator.sendBeacon(
    '/api/track/' + slug,
    new Blob([JSON.stringify({ events })], { type: 'application/json' })
  )
  events.length = 0
}`,
    },
    lessonsLearned: [
      'Tracking visibility and focus gives honest reading time, not inflated numbers from idle tabs.',
      'Row-level security lets a public link stay open without exposing other owners\' data.',
      'Batching engagement events keeps writes light during long reading sessions.',
    ],
  }
}
