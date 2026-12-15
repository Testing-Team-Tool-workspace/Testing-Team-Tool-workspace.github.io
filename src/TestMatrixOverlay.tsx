import React from 'react';

// Crisp vector QA & Testing verification matrix overlay with animated test-run
// pulses flowing along orthogonal pipeline lanes and check-node markers.
const PIPELINES = [
  { id: 'p1', d: 'M -20 95 H 120 V 155 H 300 V 105 H 520', dur: '3.8s', delay: '0s' },
  { id: 'p2', d: 'M -20 155 H 95 V 225 H 270 V 280 H 520', dur: '4.5s', delay: '-1.3s' },
  { id: 'p3', d: 'M 75 -20 V 85 H 155 V 310 H 420', dur: '4.9s', delay: '-2.0s' },
  { id: 'p4', d: 'M -20 350 H 140 V 275 H 345 V 355 H 540', dur: '4.0s', delay: '-0.8s' },
  { id: 'p5', d: 'M -20 495 H 165 V 425 H 380 V 485 H 540', dur: '4.3s', delay: '-2.6s' },
  { id: 'p6', d: 'M 215 720 V 555 H 295 V 490 H 475 V 240', dur: '4.7s', delay: '-1.6s' },
  { id: 'p7', d: 'M -20 615 H 130 V 550 H 315 V 615 H 540', dur: '3.9s', delay: '-3.0s' },
  { id: 'p8', d: 'M 385 -20 V 75 H 315 V 230 H 95', dur: '5.1s', delay: '-0.5s' },
];

const CHECKPOINTS = [
  [120, 95], [300, 155], [300, 105],
  [95, 155], [270, 225], [270, 280],
  [155, 85], [155, 310], [420, 310],
  [140, 350], [345, 275], [345, 355],
  [165, 495], [380, 425], [380, 485],
  [295, 555], [295, 490], [475, 490],
  [130, 615], [315, 550], [315, 230],
];

export default function TestMatrixOverlay() {
  return (
    <div className="testing-matrix-overlay" aria-hidden="true">
      <svg
        viewBox="0 0 500 700"
        preserveAspectRatio="xMidYMid slice"
        className="testing-matrix-svg"
      >
        <defs>
          <filter id="testing-blue-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="testing-lane-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.42" />
            <stop offset="55%" stopColor="#3b82f6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.08" />
          </linearGradient>
          <pattern id="testing-auth-grid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="rgba(96, 165, 250, 0.10)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect width="500" height="700" fill="url(#testing-auth-grid)" />

        {/* Orthogonal QA test pipeline base lanes */}
        <g>
          {PIPELINES.map((p) => (
            <path key={p.id} d={p.d} stroke="url(#testing-lane-grad)" strokeWidth="1.6" fill="none" />
          ))}
        </g>

        {/* Animated sky-blue verification pulses running across test lanes */}
        <g filter="url(#testing-blue-glow)">
          {PIPELINES.map((p) => (
            <path
              key={`${p.id}-pulse`}
              d={p.d}
              pathLength={100}
              className="testing-matrix-surge"
              style={{
                animationDuration: p.dur,
                animationDelay: p.delay,
              }}
            />
          ))}
        </g>

        {/* Verification check-nodes at pipeline milestones */}
        <g>
          {CHECKPOINTS.map(([cx, cy], idx) => (
            <g key={idx} transform={`translate(${cx} ${cy})`}>
              <rect
                x="-4.5"
                y="-4.5"
                width="9"
                height="9"
                rx="2.5"
                fill="#020617"
                stroke="#60a5fa"
                strokeWidth="1.3"
                opacity="0.72"
              />
              <circle
                r="1.9"
                fill="#93c5fd"
                className="testing-node-core"
                style={{ animationDelay: `${(idx % 7) * -0.45}s` }}
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
