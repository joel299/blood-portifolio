import { AbsoluteFill, Img, interpolate, useCurrentFrame } from 'remotion';
import androidJurisImg from '../assets/android-juris.jpg';
import { ViewportPlayer } from './ViewportPlayer';

const SNIPPETS = [
  { label: 'ART. 5', start: 12 },
  { label: 'SUMULA', start: 54 },
  { label: 'CLAUS.', start: 96 },
  { label: 'DECISAO', start: 138 },
];

export function ScrapperJurisScene() {
  const frame = useCurrentFrame();
  const hover = Math.sin(frame * 0.14) * 3;
  const pageGlow = 0.55 + 0.35 * Math.sin(frame * 0.25);

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 44%, rgba(59,130,246,0.16), #05070c 72%)',
        overflow: 'hidden',
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'grid',
          placeItems: 'center',
          transform: `translateY(${hover}px)`,
        }}
      >
        <Img
          src={androidJurisImg}
          alt="Android jurídico segurando balança e folheando livro"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center center',
            opacity: 0.96,
          }}
        />
      </div>

      <svg
        viewBox="0 0 480 264"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      >
        <path
          d="M 326 168 Q 240 42 142 132"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="2"
          strokeDasharray="6 6"
          opacity={pageGlow}
        />

        {SNIPPETS.map((s) => {
          const p = interpolate(frame - s.start, [0, 42], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          if (p <= 0 || p >= 1) return null;
          const x = interpolate(p, [0, 1], [326, 142]);
          const y = interpolate(p, [0, 0.5, 1], [168, 72, 132]);
          const op = interpolate(p, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
          return (
            <g key={s.label} transform={`translate(${x - 28}, ${y - 10})`} opacity={op}>
              <rect
                width="56"
                height="20"
                rx="5"
                fill="rgba(15,23,42,0.92)"
                stroke="#60a5fa"
                strokeWidth="1.4"
              />
              <text
                x="28"
                y="13"
                textAnchor="middle"
                fill="#dbeafe"
                fontSize="8.5"
                fontWeight="700"
              >
                {s.label}
              </text>
            </g>
          );
        })}

        <g transform="translate(14, 14)">
          <rect
            width="136"
            height="22"
            rx="11"
            fill="rgba(10,16,28,0.88)"
            stroke="rgba(96,165,250,0.55)"
          />
          <text x="11" y="14.5" fill="#bfdbfe" fontSize="9.5" fontWeight="700">
            EXTRAINDO TRECHOS
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
}

export function ScrapperJurisRemotionCard() {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-blue-400/20 bg-[#05070c]">
      <ViewportPlayer
        component={ScrapperJurisScene}
        durationInFrames={190}
        fps={20}
        compositionWidth={480}
        compositionHeight={264}
        aspectRatio="480 / 264"
      />
    </div>
  );
}
