import React from 'react'

export default function DispatchrArchitecture() {
  return (
    <div className="arch-wrap" role="img" aria-label="Dispatchr system architecture diagram">
      <svg
        viewBox="0 0 1292 382"
        className="arch-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker
            id="arch-arrow"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#b8c0cc" />
          </marker>
          <linearGradient id="arch-node-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e2024" />
            <stop offset="100%" stopColor="#141619" />
          </linearGradient>
          <linearGradient id="arch-db-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#262930" />
            <stop offset="100%" stopColor="#1a1c21" />
          </linearGradient>
          <linearGradient id="arch-db-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#121417" />
            <stop offset="35%" stopColor="#1e2026" />
            <stop offset="100%" stopColor="#121417" />
          </linearGradient>
          <filter id="arch-shadow" x="-12%" y="-16%" width="124%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#000000" floodOpacity="0.55" />
          </filter>
        </defs>

        {/* Background */}
        <rect x="0" y="0" width="1292" height="382" rx="10" fill="#0d1015" />

        {/* Subtle grid dots for crisp engineering feel */}
        <pattern id="arch-dots" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.6" fill="rgba(255,255,255,0.04)" />
        </pattern>
        <rect x="0" y="0" width="1292" height="382" rx="10" fill="url(#arch-dots)" />

        {/* ── EDGES (drawn behind labels & nodes) ── */}
        <g
          fill="none"
          stroke="#9aa3b2"
          strokeWidth="1.25"
          strokeLinejoin="round"
          strokeLinecap="round"
          markerEnd="url(#arch-arrow)"
        >
          {/* Client -> Dispatchr API */}
          <path d="M 146 154 H 299" />

          {/* Dashboard -> Postgres (OAuth / session auth) */}
          <path d="M 950 37 H 1114 Q 1122 37 1122 45 V 108 Q 1122 116 1130 116 H 1143" />

          {/* Dashboard -> Postgres (BYO-SMTP + DNS verify) */}
          <path d="M 950 63 H 1098 Q 1106 63 1106 71 V 116 Q 1106 124 1114 124 H 1143" />

          {/* Dispatchr API -> Postgres (validate + store + rate limit) */}
          <path d="M 428 132 H 1143" />

          {/* Dispatchr API -> Postgres (tracking routes /t/*) */}
          <path d="M 428 160 H 1143" />

          {/* Dispatchr API -> pg-boss queue (enqueue send-email) */}
          <path d="M 428 170 H 438 Q 446 170 446 178 V 293 Q 446 301 454 301 H 553" />

          {/* pg-boss queue -> Webhook delivery */}
          <path d="M 672 292 H 682 Q 690 292 690 284 V 222 Q 690 214 698 214 H 713" />

          {/* pg-boss queue -> Worker */}
          <path d="M 672 303 H 837" />

          {/* Worker -> pg-boss queue (enqueue deliver-webhook) */}
          <path d="M 838 320 H 696 Q 688 320 688 312 H 673" />

          {/* Webhook delivery -> Your webhook endpoint (signed POST) */}
          <path d="M 832 204 H 844 Q 852 204 852 196 H 961" />

          {/* Webhook delivery -> Postgres (delivery attempts) */}
          <path d="M 832 228 H 842 Q 850 228 850 236 V 242 Q 850 248 858 248 H 1098 Q 1106 248 1106 240 V 178 Q 1106 170 1114 170 H 1143" />

          {/* Worker -> Postgres (email_events + status) */}
          <path d="M 948 302 H 956 Q 964 302 964 294 V 280 Q 964 272 972 272 H 1114 Q 1122 272 1122 264 V 186 Q 1122 178 1130 178 H 1143" />

          {/* Worker -> Workspace BYO-SMTP (decrypt team SMTP + send) */}
          <path d="M 948 324 H 958 Q 966 324 966 332 V 332 Q 966 340 974 340 H 1135" />
        </g>

        {/* ── EDGE LABELS ── */}
        <g
          fontFamily="var(--font-mono), ui-monospace, SFMono-Regular, monospace"
          fontSize="10.5"
          fontWeight="500"
          textAnchor="middle"
          dominantBaseline="central"
        >
          {/* POST /emails + API key */}
          <rect x="150" y="143" width="144" height="22" rx="3" fill="#2a2d33" stroke="rgba(255,255,255,0.08)" />
          <text x="222" y="154" fill="#d8dde6">POST /emails + API key</text>

          {/* OAuth / session auth */}
          <rect x="965" y="26" width="136" height="22" rx="3" fill="#2a2d33" stroke="rgba(255,255,255,0.08)" />
          <text x="1033" y="37" fill="#d8dde6">OAuth / session auth</text>

          {/* BYO-SMTP + DNS verify */}
          <rect x="962" y="52" width="140" height="22" rx="3" fill="#2a2d33" stroke="rgba(255,255,255,0.08)" />
          <text x="1032" y="63" fill="#d8dde6">BYO-SMTP + DNS verify</text>

          {/* validate + store + rate limit */}
          <rect x="615" y="121" width="180" height="22" rx="3" fill="#2a2d33" stroke="rgba(255,255,255,0.08)" />
          <text x="705" y="132" fill="#d8dde6">validate + store + rate limit</text>

          {/* tracking routes /t/* */}
          <rect x="635" y="149" width="140" height="22" rx="3" fill="#2a2d33" stroke="rgba(255,255,255,0.08)" />
          <text x="705" y="160" fill="#d8dde6">tracking routes /t/*</text>

          {/* enqueue send-email */}
          <rect x="441" y="290" width="120" height="22" rx="3" fill="#2a2d33" stroke="rgba(255,255,255,0.08)" />
          <text x="501" y="301" fill="#d8dde6">enqueue send-email</text>

          {/* signed POST */}
          <rect x="866" y="183" width="80" height="22" rx="3" fill="#2a2d33" stroke="rgba(255,255,255,0.08)" />
          <text x="906" y="194" fill="#d8dde6">signed POST</text>

          {/* delivery attempts */}
          <rect x="884" y="237" width="114" height="22" rx="3" fill="#2a2d33" stroke="rgba(255,255,255,0.08)" />
          <text x="941" y="248" fill="#d8dde6">delivery attempts</text>

          {/* email_events + status */}
          <rect x="974" y="261" width="138" height="22" rx="3" fill="#2a2d33" stroke="rgba(255,255,255,0.08)" />
          <text x="1043" y="272" fill="#d8dde6">email_events + status</text>

          {/* enqueue deliver-webhook */}
          <rect x="692" y="309" width="144" height="22" rx="3" fill="#2a2d33" stroke="rgba(255,255,255,0.08)" />
          <text x="764" y="320" fill="#d8dde6">enqueue deliver-webhook</text>

          {/* decrypt team SMTP + send */}
          <rect x="970" y="329" width="158" height="22" rx="3" fill="#2a2d33" stroke="rgba(255,255,255,0.08)" />
          <text x="1049" y="340" fill="#d8dde6">decrypt team SMTP + send</text>
        </g>

        {/* ── NODES ── */}
        <g filter="url(#arch-shadow)">
          {/* Your app / SDK / curl */}
          <rect x="18" y="128" width="128" height="52" rx="2" fill="url(#arch-node-bg)" stroke="#6b7280" strokeWidth="1.2" />
          {/* Dispatchr API (Hono) */}
          <rect x="300" y="122" width="128" height="58" rx="2" fill="url(#arch-node-bg)" stroke="#6b7280" strokeWidth="1.2" />
          {/* Dashboard (Next.js) */}
          <rect x="832" y="24" width="118" height="52" rx="2" fill="url(#arch-node-bg)" stroke="#6b7280" strokeWidth="1.2" />
          {/* Webhook delivery */}
          <rect x="714" y="190" width="118" height="52" rx="2" fill="url(#arch-node-bg)" stroke="#6b7280" strokeWidth="1.2" />
          {/* Your webhook endpoint */}
          <rect x="962" y="170" width="122" height="50" rx="2" fill="url(#arch-node-bg)" stroke="#6b7280" strokeWidth="1.2" />
          {/* pg-boss queue */}
          <rect x="554" y="278" width="118" height="46" rx="2" fill="url(#arch-node-bg)" stroke="#6b7280" strokeWidth="1.2" />
          {/* Worker */}
          <rect x="838" y="292" width="110" height="44" rx="2" fill="url(#arch-node-bg)" stroke="#6b7280" strokeWidth="1.2" />
          {/* Workspace BYO-SMTP */}
          <rect x="1136" y="314" width="134" height="50" rx="2" fill="url(#arch-node-bg)" stroke="#6b7280" strokeWidth="1.2" />

          {/* Postgres cylinder */}
          <path
            d="M 1144 108 V 184 A 59 10 0 0 0 1262 184 V 108 Z"
            fill="url(#arch-db-body)"
            stroke="#6b7280"
            strokeWidth="1.2"
          />
          <ellipse
            cx="1203"
            cy="108"
            rx="59"
            ry="10"
            fill="url(#arch-db-top)"
            stroke="#6b7280"
            strokeWidth="1.2"
          />
        </g>

        {/* ── NODE LABELS ── */}
        <g
          fontFamily="var(--font-sans), system-ui, -apple-system, sans-serif"
          fontSize="12"
          fontWeight="500"
          fill="#eef1f6"
          textAnchor="middle"
          dominantBaseline="central"
        >
          <text x="82" y="147">Your app / SDK</text>
          <text x="82" y="163">/ curl</text>

          <text x="364" y="147">Dispatchr API</text>
          <text x="364" y="163" fill="#aeb6c4">(Hono)</text>

          <text x="891" y="43">Dashboard</text>
          <text x="891" y="59" fill="#aeb6c4">(Next.js)</text>

          <text x="773" y="209">Webhook</text>
          <text x="773" y="225">delivery</text>

          <text x="1023" y="188">Your webhook</text>
          <text x="1023" y="204">endpoint</text>

          <text x="613" y="301">pg-boss queue</text>

          <text x="893" y="314">Worker</text>

          <text x="1203" y="156">Postgres</text>

          <text x="1203" y="332">Workspace BYO-</text>
          <text x="1203" y="348">SMTP</text>
        </g>
      </svg>

      <style>{`
        .arch-wrap {
          width: 100%;
          overflow-x: auto;
          border: 1px solid rgba(242, 240, 236, 0.14);
          border-radius: 12px;
          background: #0d1015;
          -webkit-overflow-scrolling: touch;
        }
        .arch-svg {
          display: block;
          width: 100%;
          min-width: 780px;
          height: auto;
        }
      `}</style>
    </div>
  )
}
