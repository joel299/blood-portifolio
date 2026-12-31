import { ViewportPlayer } from './ViewportPlayer';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

const WAYPOINTS = [
  { x: 56, y: 196, label: 'P1' },
  { x: 152, y: 132, label: 'P2' },
  { x: 256, y: 162, label: 'P3' },
  { x: 356, y: 84, label: 'P4' },
  { x: 426, y: 122, label: 'FIM' },
];

const ROUTE_D = 'M 56 196 L 152 132 L 256 162 L 356 84 L 426 122';

function pointAtProgress(t: number) {
  const segCount = WAYPOINTS.length - 1;
  const scaled = Math.max(0, Math.min(segCount - 0.0001, t * segCount));
  const idx = Math.floor(scaled);
  const local = scaled - idx;
  const a = WAYPOINTS[idx];
  const b = WAYPOINTS[idx + 1];
  const x = a.x + (b.x - a.x) * local;
  const y = a.y + (b.y - a.y) * local;
  const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  return { x, y, angle, passedIdx: idx };
}

export function MobileDriveScene() {
  const frame = useCurrentFrame();
  // 0..170 drives along route; 170..210 pauses showing full completed route
  const t = interpolate(frame, [0, 165], [0, 1], { extrapolateRight: 'clamp' });
  const { x, y, angle } = pointAtProgress(t);
  const totalLen = 470;

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 48%, rgba(249,115,22,0.16), #070606 72%)',
        overflow: 'hidden',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 480 264" style={{ width: '100%', height: '100%' }}>
        {/* Map grid */}
        {[44, 88, 132, 176, 220].map((gy) => (
          <line key={`h-${gy}`} x1="0" x2="480" y1={gy} y2={gy} stroke="rgba(255,255,255,0.06)" />
        ))}
        {[60, 120, 180, 240, 300, 360, 420].map((gx) => (
          <line key={`v-${gx}`} y1="0" y2="264" x1={gx} x2={gx} stroke="rgba(255,255,255,0.06)" />
        ))}

        {/* Unlit route guide */}
        <path
          d={ROUTE_D}
          fill="none"
          stroke="rgba(249,115,22,0.18)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="6 8"
        />

        {/* Route drawing itself behind the car */}
        <path
          d={ROUTE_D}
          fill="none"
          stroke="#f97316"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={totalLen}
          strokeDashoffset={totalLen * (1 - t)}
        />

        {/* Waypoint pings & flags */}
        {WAYPOINTS.map((wp, idx) => {
          const threshold = idx / (WAYPOINTS.length - 1);
          const reached = t >= threshold;
          if (!reached) {
            return (
              <circle
                key={wp.label}
                cx={wp.x}
                cy={wp.y}
                r="5"
                fill="rgba(255,255,255,0.18)"
                stroke="rgba(249,115,22,0.4)"
                strokeWidth="1.5"
              />
            );
          }

          const pingAge = ((frame - idx * 41) % 36) / 36;
          const pingR = 8 + Math.max(0, pingAge) * 18;
          const pingOp = Math.max(0, 1 - pingAge) * 0.65;

          return (
            <g key={wp.label} transform={`translate(${wp.x}, ${wp.y})`}>
              <circle r={pingR} fill="none" stroke="#fb923c" strokeWidth="1.8" opacity={pingOp} />
              <circle r="6.5" fill="#f97316" stroke="#fff7ed" strokeWidth="1.8" />
              {/* Flag pole & banner */}
              <line x1="0" y1="-6" x2="0" y2="-30" stroke="#fff7ed" strokeWidth="2" />
              <path d="M 0 -30 L 22 -24 L 0 -18 Z" fill={idx === WAYPOINTS.length - 1 ? '#22c55e' : '#f97316'} />
              <text
                x="11"
                y="-34"
                textAnchor="middle"
                fill="#ffedd5"
                fontSize="9.5"
                fontWeight="700"
              >
                {wp.label}
              </text>
            </g>
          );
        })}

        {/* Car sprite following the route */}
        <g transform={`translate(${x}, ${y}) rotate(${angle})`}>
          <rect
            x="-17"
            y="-9"
            width="34"
            height="18"
            rx="6"
            fill="#111317"
            stroke="#fb923c"
            strokeWidth="2.2"
          />
          <rect x="-7" y="-6.5" width="14" height="13" rx="3" fill="#f97316" opacity="0.85" />
          {/* Headlights */}
          <circle cx="15" cy="-4.5" r="2" fill="#fff7ed" />
          <circle cx="15" cy="4.5" r="2" fill="#fff7ed" />
          <path d="M 17 -6 L 34 -13 L 34 13 L 17 6 Z" fill="rgba(255,247,237,0.12)" />
        </g>

        {/* Status chip */}
        <g transform="translate(18, 16)">
          <rect
            width={t >= 1 ? 124 : 112}
            height="24"
            rx="12"
            fill="rgba(17,19,23,0.9)"
            stroke="rgba(249,115,22,0.6)"
          />
          <text x="12" y="15.5" fill="#ffedd5" fontSize="10.5" fontWeight="700">
            {t >= 1 ? 'ROTA CONCLUÍDA' : 'EM ROTA • AO VIVO'}
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
}

export function MobileDriveRemotionCard() {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-orange-400/20 bg-[#070606]">
      <ViewportPlayer
        component={MobileDriveScene}
        durationInFrames={210}
        fps={20}
        compositionWidth={480}
        compositionHeight={264}
        aspectRatio="480 / 264"
      />
    </div>
  );
}
