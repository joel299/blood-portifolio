import { ViewportPlayer } from './ViewportPlayer';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

// Todas as colunas formam aleatoriamente o nome JOEL QUINTANA em queda rápida
const MATRIX_COLS = [
  { x: 18, chars: 'JOELQU', speed: 5.4, offset: 0 },
  { x: 66, chars: 'INTANA', speed: 6.2, offset: 48 },
  { x: 118, chars: 'QUINTA', speed: 4.8, offset: 96 },
  { x: 168, chars: 'NAJOEL', speed: 5.9, offset: 24 },
  { x: 218, chars: 'JOELQU', speed: 6.4, offset: 120 },
  { x: 268, chars: 'INTANA', speed: 5.1, offset: 60 },
  { x: 318, chars: 'ELQUIN', speed: 5.8, offset: 15 },
  { x: 368, chars: 'TANAJO', speed: 4.9, offset: 82 },
  { x: 418, chars: 'JOELQU', speed: 6.1, offset: 36 },
  { x: 462, chars: 'INTANA', speed: 5.6, offset: 110 },
];

const PACKETS = [
  { sx: 92, sy: 64, label: 'TEL', start: 30 },
  { sx: 378, sy: 72, label: 'MAIL', start: 75 },
  { sx: 146, sy: 176, label: 'URL', start: 120 },
  { sx: 344, sy: 178, label: 'CSV', start: 165 },
  { sx: 230, sy: 48, label: 'LEAD', start: 210 },
];

export function WebscrapingMatrixScene() {
  const frame = useCurrentFrame();
  const cx = 240;
  const cy = 114;
  const folderX = 240;
  const folderY = 232;

  const activeIdx = Math.floor(((frame % 200) / 200) * PACKETS.length);
  const pkt = PACKETS[activeIdx];
  const localT = (frame % 40) / 40;

  let spiderX = cx;
  let spiderY = cy;
  if (localT < 0.45) {
    const p = localT / 0.45;
    spiderX = interpolate(p, [0, 1], [cx, pkt.sx]);
    spiderY = interpolate(p, [0, 1], [cy, pkt.sy]);
  } else {
    const p = (localT - 0.45) / 0.55;
    spiderX = interpolate(p, [0, 1], [pkt.sx, folderX]);
    spiderY = interpolate(p, [0, 1], [pkt.sy, folderY - 16]);
  }

  const filledCount = Math.min(5, Math.floor((frame % 200) / 40) + (localT > 0.85 ? 1 : 0));

  const spokes = [
    [cx, cy, 48, 32],
    [cx, cy, 240, 16],
    [cx, cy, 432, 32],
    [cx, cy, 44, 152],
    [cx, cy, 436, 152],
    [cx, cy, 88, 224],
    [cx, cy, 392, 224],
  ];

  const webRings = [38, 72, 108, 144];
  const webBuild = interpolate(frame, [0, 30], [0.25, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 42%, rgba(34,197,94,0.18), #050806 72%)',
        overflow: 'hidden',
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
      }}
    >
      <svg viewBox="0 0 480 264" style={{ width: '100%', height: '100%' }}>
        {/* Chuva Matrix rápida escrevendo JOEL QUINTANA aleatoriamente */}
        {MATRIX_COLS.map((col, ci) =>
          col.chars.split('').map((ch, ri) => {
            const y = ((frame * col.speed + col.offset + ri * 22) % 290) - 18;
            const op = interpolate(y, [-10, 120, 270], [0.16, 0.58, 0.1]);
            const isLead = ri === 0 || ri === 5;
            return (
              <text
                key={`${ci}-${ri}`}
                x={col.x}
                y={y}
                fill={isLead ? '#bbf7d0' : '#22c55e'}
                fontSize="12"
                fontWeight="700"
                opacity={op}
              >
                {ch}
              </text>
            );
          }),
        )}

        {/* Teia holográfica */}
        {spokes.map(([x1, y1, x2, y2], i) => (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x1 + (x2 - x1) * webBuild}
            y2={y1 + (y2 - y1) * webBuild}
            stroke="#22c55e"
            strokeWidth="1.2"
            opacity="0.5"
          />
        ))}

        {webRings.map((r, i) => (
          <ellipse
            key={r}
            cx={cx}
            cy={cy}
            rx={r * 1.25 * webBuild}
            ry={r * 0.68 * webBuild}
            fill="none"
            stroke="#22c55e"
            strokeWidth="1"
            strokeDasharray="6 4"
            opacity={0.46 - i * 0.06}
          />
        ))}

        {/* Pacote coletado */}
        {localT >= 0.4 && localT < 0.96 && (
          <g transform={`translate(${spiderX}, ${spiderY + 14})`}>
            <rect
              x="-20"
              y="-9"
              width="40"
              height="18"
              rx="4"
              fill="#052e16"
              stroke="#4ade80"
              strokeWidth="1.4"
            />
            <text
              x="0"
              y="3.5"
              textAnchor="middle"
              fill="#bbf7d0"
              fontSize="9"
              fontWeight="700"
            >
              {pkt.label}
            </text>
          </g>
        )}

        {/* Fio e aranha */}
        <line
          x1={cx}
          y1={cy}
          x2={spiderX}
          y2={spiderY}
          stroke="#4ade80"
          strokeWidth="1.4"
          opacity="0.78"
        />

        <g transform={`translate(${spiderX}, ${spiderY})`}>
          {[-1, 1].map((side) =>
            [-10, -3, 4, 11].map((dy, li) => (
              <path
                key={`${side}-${li}`}
                d={`M ${side * 6} ${dy * 0.4} L ${side * 15} ${dy - Math.sin(frame * 0.65 + li) * 2.8} L ${side * 22} ${dy + 5}`}
                fill="none"
                stroke="#4ade80"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )),
          )}
          <ellipse cx="0" cy="-4" rx="7" ry="6" fill="#052e16" stroke="#4ade80" strokeWidth="1.8" />
          <ellipse cx="0" cy="6" rx="9" ry="8" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
          <circle cx="-2.5" cy="-5" r="1.4" fill="#bbf7d0" />
          <circle cx="2.5" cy="-5" r="1.4" fill="#bbf7d0" />
        </g>

        {/* Pasta de dados */}
        <g transform={`translate(${folderX - 48}, ${folderY - 22})`}>
          <path
            d="M 4 8 L 32 8 L 40 0 L 92 0 Q 96 0 96 4 L 96 40 Q 96 44 92 44 L 4 44 Q 0 44 0 40 L 0 12 Q 0 8 4 8 Z"
            fill="#071f11"
            stroke="#4ade80"
            strokeWidth="2"
          />
          {[0, 1, 2, 3, 4].map((slot) => (
            <rect
              key={slot}
              x={10 + slot * 16}
              y={19}
              width="12"
              height="16"
              rx="2"
              fill={slot < filledCount ? '#22c55e' : 'rgba(34,197,94,0.12)'}
              stroke="#22c55e"
              strokeWidth="0.9"
            />
          ))}
          <text
            x="48"
            y="14"
            textAnchor="middle"
            fill="#86efac"
            fontSize="8.5"
            fontWeight="700"
          >
            DADOS ({filledCount}/5)
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
}

export function WebscrapingRemotionCard() {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-emerald-400/20 bg-[#050806]">
      <ViewportPlayer
        component={WebscrapingMatrixScene}
        durationInFrames={200}
        fps={20}
        compositionWidth={480}
        compositionHeight={264}
        aspectRatio="480 / 264"
      />
    </div>
  );
}
