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
  liveUrl?: string
  repoUrl?: string
  thumbnail?: string | null
  overview: string
  stats: CaseStudyStat[]
  systemSpecs?: SystemSpec[]
  codeSnippet?: {
    language: string
    caption: string
    code: string
  }
  lessonsLearned?: string[]
  problem: string
  solution: string
  architecture: {
    overview: string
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
    liveUrl: 'https://nexusforce.vercel.app',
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
    tagline: 'OPEN-SOURCE SELF-HOSTABLE EMAIL API',
    subtitle: 'A transactional email platform with a clean REST API, reliable Postgres queue, and pluggable SMTP or SES delivery.',
    year: '2026',
    category: 'Open Source · API',
    status: 'shipped',
    statusLabel: 'Open Source',
    repoUrl: 'https://github.com/AdityaKumar1511/dispatcher',
    thumbnail: null,
    overview:
      'Transactional email APIs like Resend are great to use but charge per email and lock you into their infrastructure. Dispatchr is an open-source alternative that gives you the same workflow on your own server. You send a POST /emails request with an API key, and the email is queued, delivered through a pluggable provider, and logged with its status. A Next.js dashboard lets you manage API keys, domains and templates, and inspect every email\'s delivery history.',
    stats: [
      { value: '1', label: 'API Request to Send' },
      { value: '0', label: 'Per-Email Pricing' },
      { value: '2+', label: 'Delivery Providers' },
      { value: '100%', label: 'Self-Hostable' }
    ],
    problem:
      'Hosted transactional email APIs are easy to integrate, but they charge per email and keep your sending infrastructure under someone else\'s control. Teams that want predictable costs and full ownership of their email data have no simple, modern option to run the same workflow on their own server.',
    solution:
      'Built Dispatchr as an open-source email platform that pairs a Hono REST API with a Postgres-backed job queue and a Next.js dashboard. Providers sit behind one send contract, so SMTP and Amazon SES can be swapped without changing the API. A Mailpit setup makes local development cost nothing.',
    architecture: {
      overview:
        'The client calls the Hono API with an API key. The API validates the request, stores the email in Postgres and enqueues a job. A separate worker picks up jobs from pg-boss and sends them through the configured provider. The worker updates the status, and the Next.js dashboard reads that data to show logs and status.',
      steps: [
        {
          number: '01',
          title: 'Authenticated REST Request',
          description:
            'The client sends a POST /emails request with an API key. The Hono API validates the key and the payload.'
        },
        {
          number: '02',
          title: 'Store and Enqueue',
          description:
            'The email is written to Postgres with Drizzle and a job is enqueued in pg-boss, so sends survive restarts and retry on failure.'
        },
        {
          number: '03',
          title: 'Provider-Agnostic Delivery',
          description:
            'A separate worker picks up jobs and sends each email through the configured provider, SMTP or Amazon SES, behind one send interface.'
        },
        {
          number: '04',
          title: 'Status Tracking and Dashboard',
          description:
            'The worker updates the email lifecycle (queued, sent, failed). The Next.js dashboard reads the data to show logs, API keys, domains and templates.'
        }
      ]
    },
    techStack: [
      {
        name: 'Hono (TypeScript)',
        role: 'REST API Layer',
        reason: 'Fast, lightweight framework that runs cleanly in a pnpm monorepo and keeps the API surface small.'
      },
      {
        name: 'Next.js',
        role: 'Dashboard',
        reason: 'Manages API keys, domains and templates, and shows delivery logs and status at a glance.'
      },
      {
        name: 'PostgreSQL + Drizzle ORM',
        role: 'Database and Queue Store',
        reason: 'One Postgres instance holds both app data and the job queue, so there is no Redis to run when self-hosting.'
      },
      {
        name: 'pg-boss',
        role: 'Job Queue and Worker',
        reason: 'Retries failed sends and survives restarts, using Postgres only to keep infrastructure simple.'
      },
      {
        name: 'SMTP + Amazon SES',
        role: 'Email Transport Providers',
        reason: 'SMTP works out of the box, and SES slots in as a drop-in provider behind the same interface.'
      },
      {
        name: 'Mailpit + pnpm monorepo',
        role: 'Local Dev Tooling',
        reason: 'Runs the full flow locally with a catch-all inbox at no cost. Shared types and schema live in packages used by both apps.'
      }
    ],
    engineeringChallenges: [
      {
        challenge: 'Keeping Self-Hosting to One Dependency',
        solution:
          'Chose pg-boss over Redis and BullMQ so both data and the queue live in Postgres. There is no second service to deploy or monitor.'
      },
      {
        challenge: 'Adding a Cloud Provider Without Touching Core Code',
        solution:
          'Built against SMTP and Mailpit first, then put providers behind a single send() interface. Amazon SES slotted in without changing the API or worker.'
      },
      {
        challenge: 'Sharing Types and Schema Across the Monorepo',
        solution:
          'Kept shared types and the Drizzle database schema in packages that both the API and dashboard import, so the contract stays in one place.'
      }
    ],
    keyFeatures: [
      'REST API: send emails with one authenticated POST /emails request and per-key authentication',
      'Reliable queue: Postgres-backed jobs with pg-boss so sends retry on failure and survive restarts',
      'Pluggable providers: SMTP out of the box, with Amazon SES as a drop-in provider behind one interface',
      'Delivery tracking: every email moves through queued, sent and failed states with inspectable logs',
      'Dashboard: manage API keys, view email logs and see status at a glance',
      'Local development with Mailpit: full flow runs locally with a catch-all inbox and no cloud cost',
      'Self-hostable: the whole system runs from one monorepo with a single database'
    ],
    results:
      'Dispatchr provides a complete, self-hostable email workflow with no per-email pricing. Sends are queued and retried reliably, providers can be swapped or added through one interface, and the dashboard gives full delivery visibility.',
    systemSpecs: [
      { label: 'API LAYER', value: 'Hono', note: 'TypeScript API with per-key authentication' },
      { label: 'QUEUE', value: 'pg-boss', note: 'Postgres-backed jobs with retries and restart safety' },
      { label: 'PROVIDERS', value: 'SMTP + SES', note: 'Pluggable send() interface for each provider' },
      { label: 'DATABASE', value: 'PostgreSQL', note: 'Drizzle ORM schema shared across the monorepo' }
    ],
    codeSnippet: {
      language: 'typescript',
      caption: 'Send an email with one authenticated API request',
      code: `const res = await fetch('http://localhost:3000/emails', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer ' + process.env.DISPATCHR_API_KEY,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    from: 'hello@yourdomain.com',
    to: 'user@example.com',
    subject: 'Welcome',
    html: '<p>Your account is ready.</p>',
  }),
})

const email = await res.json()
// { id, status: 'queued', ... }`,
    },
    lessonsLearned: [
      'Using Postgres as both the data store and the queue removes an entire service from self-hosting.',
      'A single send() provider contract keeps the API and worker independent of any email vendor.',
      'Starting with SMTP and Mailpit kept development free and made the SES provider a small addition.',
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
