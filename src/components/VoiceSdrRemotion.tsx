import { ViewportPlayer } from './ViewportPlayer';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import androidSdrImg from '../assets/android-sdr.jpg';
import humanLeadImg from '../assets/human-lead.jpg';

const CONVERSATION = [
  { from: 'sdr' as const, start: 95, text: 'Olá, sou o agente SDR. Posso falar 30s?' },
  { from: 'lead' as const, start: 145, text: 'Sim, pode falar.' },
  { from: 'sdr' as const, start: 185, text: 'Qual o melhor horário para uma demo?' },
  { from: 'lead' as const, start: 235, text: 'Amanhã às 14h funciona.' },
];

function HologramPortrait({
  src,
  alt,
  speaking,
  color,
  frame,
  size,
}: {
  src: string;
  alt: string;
  speaking: boolean;
  color: string;
  frame: number;
  size: number;
}) {
  const pulse = speaking ? 0.85 + 0.15 * Math.sin(frame * 0.45) : 0.45;
  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        margin: '0 auto',
        borderRadius: '50%',
        overflow: 'hidden',
        border: `1.5px solid ${color}`,
        boxShadow: speaking
          ? `0 0 26px ${color}88, inset 0 0 18px ${color}44`
          : `0 0 10px ${color}33`,
        background: '#05070c',
      }}
    >
      <Img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center top',
          opacity: pulse,
          transform: speaking ? `scale(${1.02 + 0.02 * Math.sin(frame * 0.35)})` : 'scale(1)',
        }}
      />
    </div>
  );
}

export function AgenticVoiceSdrScene() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isSplit = frame >= 85;
  const dialProgress = spring({ frame, fps, config: { damping: 16 } });
  const splitProgress = spring({
    frame: Math.max(0, frame - 85),
    fps,
    config: { damping: 18 },
  });

  const activeMessage = [...CONVERSATION].reverse().find((m) => frame >= m.start);
  const sdrSpeaking = !isSplit || activeMessage?.from === 'sdr';
  const leadSpeaking = isSplit && activeMessage?.from === 'lead';
  const visibleMessages = CONVERSATION.filter((m) => frame >= m.start).slice(-3);

  const ringScale = 1 + ((frame % 45) / 45) * 0.55;
  const ringOpacity = interpolate(frame % 45, [0, 45], [0.6, 0]);

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 45%, rgba(34,211,238,0.16), rgba(5,7,12,1) 68%)',
        color: '#f4f4f2',
        fontFamily: 'system-ui, sans-serif',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {!isSplit ? (
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            transform: `scale(${0.92 + 0.08 * dialProgress})`,
          }}
        >
          <div style={{ position: 'relative', width: 172, height: 172 }}>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                border: '1.5px solid #22d3ee',
                transform: `scale(${ringScale})`,
                opacity: ringOpacity,
              }}
            />
            <HologramPortrait
              src={androidSdrImg}
              alt="Android SDR com headset"
              speaking={sdrSpeaking}
              color="#22d3ee"
              frame={frame}
              size={172}
            />
          </div>

          <div
            style={{
              padding: '7px 18px',
              borderRadius: 999,
              border: '1px solid rgba(34,211,238,0.5)',
              background: 'rgba(11,18,32,0.86)',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: '#22d3ee',
            }}
          >
            {frame < 45 ? 'DISCANDO...' : 'CONECTANDO CHAMADA...'}
          </div>
        </AbsoluteFill>
      ) : (
        <AbsoluteFill
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.65fr 1fr',
            alignItems: 'center',
            padding: '16px 18px',
            gap: 12,
            opacity: splitProgress,
          }}
        >
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <HologramPortrait
              src={androidSdrImg}
              alt="Android SDR"
              speaking={sdrSpeaking}
              color="#22d3ee"
              frame={frame}
              size={122}
            />
            <div style={{ fontSize: 11, fontWeight: 700, color: '#22d3ee', letterSpacing: '0.06em' }}>
              ANDROID SDR
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              background: 'rgba(9,13,22,0.82)',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: 12,
              padding: '12px',
              minHeight: 176,
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                fontSize: 10,
                color: '#9ca3af',
                textAlign: 'center',
                letterSpacing: '0.06em',
                marginBottom: 2,
              }}
            >
              CHAMADA ATIVA • SIMULAÇÃO
            </div>
            {visibleMessages.map((msg, i) => {
              const localOpacity = interpolate(frame - msg.start, [0, 12], [0, 1], {
                extrapolateRight: 'clamp',
              });
              const isSdr = msg.from === 'sdr';
              return (
                <div
                  key={i}
                  style={{
                    alignSelf: isSdr ? 'flex-start' : 'flex-end',
                    maxWidth: '92%',
                    opacity: localOpacity,
                    padding: '6px 10px',
                    borderRadius: 10,
                    fontSize: 11.5,
                    lineHeight: 1.3,
                    background: isSdr
                      ? 'rgba(34,211,238,0.18)'
                      : 'rgba(59,130,246,0.22)',
                    border: `1px solid ${
                      isSdr ? 'rgba(34,211,238,0.45)' : 'rgba(96,165,250,0.45)'
                    }`,
                    color: '#f4f4f2',
                  }}
                >
                  {msg.text}
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <HologramPortrait
              src={humanLeadImg}
              alt="Silhueta humana atendendo a ligação"
              speaking={leadSpeaking}
              color="#60a5fa"
              frame={frame}
              size={122}
            />
            <div style={{ fontSize: 11, fontWeight: 700, color: '#60a5fa', letterSpacing: '0.06em' }}>
              CLIENTE
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
}

export function VoiceSdrRemotionCard() {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/15 bg-[#05070c]">
      <ViewportPlayer
        component={AgenticVoiceSdrScene}
        durationInFrames={300}
        fps={20}
        compositionWidth={640}
        compositionHeight={320}
        aspectRatio="2 / 1"
      />
    </div>
  );
}
