import { ViewportPlayer } from './ViewportPlayer';
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from 'remotion';
import androidSdrImg from '../assets/android-sdr.jpg';

const NOTICES = [
  { id: 1, label: 'EDITAL #01', start: 18 },
  { id: 2, label: 'EDITAL #02', start: 62 },
  { id: 3, label: 'EDITAL #03', start: 106 },
  { id: 4, label: 'EDITAL #04', start: 150 },
];

export function WebscrapperEditaisScene() {
  const frame = useCurrentFrame();
  const stackedCount = NOTICES.filter((n) => frame >= n.start + 32).length;
  const androidBounce = Math.sin(frame * 0.22) * 3;

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 38% 45%, rgba(34,211,238,0.16), #05070c 72%)',
        overflow: 'hidden',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 480 264" style={{ width: '100%', height: '100%' }}>
        {/* Grade holográfica */}
        {[44, 88, 132, 176, 220].map((gy) => (
          <line key={`h-${gy}`} x1="0" x2="480" y1={gy} y2={gy} stroke="rgba(34,211,238,0.06)" />
        ))}
        {[80, 160, 240, 320, 400].map((gx) => (
          <line key={`v-${gx}`} y1="0" y2="264" x1={gx} x2={gx} stroke="rgba(34,211,238,0.06)" />
        ))}

        {/* Painel Web de origem */}
        <g transform="translate(22, 34)">
          <rect
            width="124"
            height="156"
            rx="10"
            fill="rgba(8,14,26,0.9)"
            stroke="rgba(34,211,238,0.45)"
            strokeWidth="1.5"
          />
          <circle cx="14" cy="14" r="3" fill="#ef4444" />
          <circle cx="25" cy="14" r="3" fill="#eab308" />
          <circle cx="36" cy="14" r="3" fill="#22c55e" />
          <text x="14" y="34" fill="#67e8f9" fontSize="9.5" fontWeight="700">
            PORTAL WEB
          </text>
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(12, ${48 + row * 24})`}>
              <rect
                width="100"
                height="16"
                rx="4"
                fill="rgba(34,211,238,0.12)"
                stroke="rgba(34,211,238,0.35)"
              />
              <text x="8" y="11" fill="#cffafe" fontSize="8">
                EDITAL #0{row + 1}
              </text>
            </g>
          ))}
        </g>

        {/* Trilha de transferência até a caixa */}
        <path
          d="M 146 112 Q 250 56 352 146"
          fill="none"
          stroke="rgba(34,211,238,0.28)"
          strokeWidth="2"
          strokeDasharray="6 6"
        />

        {/* Editais voando da Web para a caixa */}
        {NOTICES.map((n, idx) => {
          const p = interpolate(frame - n.start, [0, 32], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          if (p <= 0 || p >= 1) return null;
          const x = interpolate(p, [0, 1], [120, 368]);
          const y = interpolate(p, [0, 0.5, 1], [82 + idx * 14, 48, 178 - idx * 20]);
          return (
            <g key={n.id} transform={`translate(${x - 32}, ${y - 10})`}>
              <rect
                width="64"
                height="20"
                rx="4"
                fill="#083344"
                stroke="#22d3ee"
                strokeWidth="1.5"
              />
              <text x="32" y="13" textAnchor="middle" fill="#ecfeff" fontSize="8" fontWeight="700">
                {n.label}
              </text>
            </g>
          );
        })}

        {/* Caixa onde os editais são empilhados */}
        <g transform="translate(324, 108)">
          <rect
            x="0"
            y="84"
            width="124"
            height="42"
            rx="6"
            fill="#0b1220"
            stroke="#22d3ee"
            strokeWidth="2"
          />
          <text x="62" y="109" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontWeight="700">
            CAIXA ({stackedCount}/4)
          </text>
          {/* Pilha crescente */}
          {Array.from({ length: stackedCount }).map((_, si) => (
            <g key={si} transform={`translate(14, ${64 - si * 18})`}>
              <rect
                width="96"
                height="15"
                rx="3"
                fill="#0e7490"
                stroke="#a5f3fc"
                strokeWidth="1.2"
              />
              <text x="48" y="10.5" textAnchor="middle" fill="#ecfeff" fontSize="7.5" fontWeight="700">
                EDITAL #0{si + 1}
              </text>
            </g>
          ))}
        </g>
      </svg>

      {/* Android holográfico no centro */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 112,
          height: 112,
          transform: `translate(-58%, ${-42 + androidBounce}px)`,
          borderRadius: '50%',
          overflow: 'hidden',
          border: '1.5px solid #22d3ee',
          boxShadow: '0 0 24px rgba(34,211,238,0.45)',
          background: '#05070c',
        }}
      >
        <Img
          src={androidSdrImg}
          alt="Android coletando editais"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
        />
      </div>
    </AbsoluteFill>
  );
}

export function WebscrapperEditaisRemotionCard() {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-cyan-400/20 bg-[#05070c]">
      <ViewportPlayer
        component={WebscrapperEditaisScene}
        durationInFrames={210}
        fps={20}
        compositionWidth={480}
        compositionHeight={264}
        aspectRatio="480 / 264"
      />
    </div>
  );
}
