import React from 'react';

interface LaneSpec {
  id: string;
  d: string;
  delay: string;
  dur: string;
  thin?: boolean;
}

// Orthogonal QA test-pipeline lanes and verification matrix paths radiating
// outward across the #f8fafc splash screen toward the viewport edges.
const TEST_LANES: LaneSpec[] = [
  // Upper-left test matrix lanes
  { id: 'ul-1', d: 'M 670 420 H 500 V 310 H 290 V 180 H -40', delay: '0s', dur: '4.4s' },
  { id: 'ul-2', d: 'M 670 434 H 516 V 326 H 306 V 196 H -40', delay: '0.25s', dur: '4.6s', thin: true },
  { id: 'ul-3', d: 'M 720 390 V 250 H 540 V 120 H 240 V -20', delay: '0.4s', dur: '4.8s' },
  { id: 'ul-4', d: 'M 760 385 V 220 H 610 V 80 H 110 V -20', delay: '0.6s', dur: '5.0s', thin: true },

  // Lower-left test matrix lanes
  { id: 'll-1', d: 'M 670 480 H 500 V 590 H 290 V 720 H -40', delay: '0.15s', dur: '4.5s' },
  { id: 'll-2', d: 'M 670 466 H 516 V 574 H 306 V 704 H -40', delay: '0.35s', dur: '4.7s', thin: true },
  { id: 'll-3', d: 'M 720 510 V 650 H 540 V 780 H 240 V 920', delay: '0.5s', dur: '4.9s' },
  { id: 'll-4', d: 'M 760 515 V 680 H 610 V 820 H 110 V 920', delay: '0.7s', dur: '5.1s', thin: true },

  // Upper-right test matrix lanes
  { id: 'ur-1', d: 'M 930 420 H 1100 V 310 H 1310 V 180 H 1640', delay: '0.1s', dur: '4.4s' },
  { id: 'ur-2', d: 'M 930 434 H 1084 V 326 H 1294 V 196 H 1640', delay: '0.3s', dur: '4.6s', thin: true },
  { id: 'ur-3', d: 'M 880 390 V 250 H 1060 V 120 H 1360 V -20', delay: '0.45s', dur: '4.8s' },
  { id: 'ur-4', d: 'M 840 385 V 220 H 990 V 80 H 1490 V -20', delay: '0.65s', dur: '5.0s', thin: true },

  // Lower-right test matrix lanes
  { id: 'lr-1', d: 'M 930 480 H 1100 V 590 H 1310 V 720 H 1640', delay: '0.2s', dur: '4.5s' },
  { id: 'lr-2', d: 'M 930 466 H 1084 V 574 H 1294 V 704 H 1640', delay: '0.4s', dur: '4.7s', thin: true },
  { id: 'lr-3', d: 'M 880 510 V 650 H 1060 V 780 H 1360 V 920', delay: '0.55s', dur: '4.9s' },
  { id: 'lr-4', d: 'M 840 515 V 680 H 990 V 820 H 1490 V 920', delay: '0.75s', dur: '5.1s', thin: true },

  // North & South verification axes
  { id: 'n-1', d: 'M 800 380 V 190 H 740 V -20', delay: '0.2s', dur: '4.3s' },
  { id: 'n-2', d: 'M 812 380 V 205 H 870 V -20', delay: '0.45s', dur: '4.5s', thin: true },
  { id: 's-1', d: 'M 800 520 V 710 H 740 V 920', delay: '0.2s', dur: '4.3s' },
  { id: 's-2', d: 'M 812 520 V 695 H 870 V 920', delay: '0.45s', dur: '4.5s', thin: true },
];

const CHECK_NODES: Array<{ x: number; y: number; delay: string }> = [
  { x: 670, y: 420, delay: '0s' },
  { x: 670, y: 480, delay: '0.15s' },
  { x: 930, y: 420, delay: '0.1s' },
  { x: 930, y: 480, delay: '0.2s' },
  { x: 720, y: 390, delay: '0.4s' },
  { x: 720, y: 510, delay: '0.5s' },
  { x: 880, y: 390, delay: '0.45s' },
  { x: 880, y: 510, delay: '0.55s' },
  { x: 500, y: 310, delay: '1.0s' },
  { x: 500, y: 590, delay: '1.1s' },
  { x: 1100, y: 310, delay: '1.05s' },
  { x: 1100, y: 590, delay: '1.15s' },
  { x: 540, y: 250, delay: '1.35s' },
  { x: 540, y: 650, delay: '1.45s' },
  { x: 1060, y: 250, delay: '1.4s' },
  { x: 1060, y: 650, delay: '1.5s' },
  { x: 290, y: 180, delay: '2.1s' },
  { x: 290, y: 720, delay: '2.2s' },
  { x: 1310, y: 180, delay: '2.15s' },
  { x: 1310, y: 720, delay: '2.25s' },
];

export default function TestingSplashLoader({ label = 'Checking workspace access...' }: { label?: string }) {
  return (
    <div className="auth-loading testing-splash" role="status" aria-live="polite">
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="testing-splash-svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="testing-slow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#003049" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#D62828" stopOpacity="0.48" />
            <stop offset="80%" stopColor="#F77F00" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#FCBF49" stopOpacity="0.55" />
          </linearGradient>
          <pattern id="testing-splash-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0, 48, 73, 0.08)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect width="1600" height="900" fill="url(#testing-splash-grid)" />

        {/* Subtle static guide lanes */}
        <g>
          {TEST_LANES.map((t) => (
            <path key={`${t.id}-base`} d={t.d} className="testing-splash-track-base" />
          ))}
        </g>

        {/* Animated test-suite verification lanes */}
        <g>
          {TEST_LANES.map((t) => (
            <path
              key={t.id}
              d={t.d}
              pathLength={100}
              className={`testing-splash-lane-draw ${t.thin ? 'testing-splash-lane-thin' : 'testing-splash-lane-main'}`}
              style={{
                animationDuration: t.dur,
                animationDelay: t.delay,
              }}
            />
          ))}
        </g>

        {/* Verification check-nodes along the test pipeline */}
        <g>
          {CHECK_NODES.map((n, i) => (
            <g key={i} transform={`translate(${n.x - 4} ${n.y - 4})`}>
              <rect
                width="8"
                height="8"
                rx="2.5"
                className="testing-splash-node"
                style={{ animationDelay: n.delay }}
              />
            </g>
          ))}
        </g>
      </svg>

      <span className="testing-splash-text">
        <span className="testing-splash-dot" aria-hidden="true" />
        {label}
      </span>
    </div>
  );
}
