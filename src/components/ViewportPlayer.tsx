import { Player, type PlayerRef } from '@remotion/player';
import { useEffect, useRef, type ComponentType } from 'react';

export interface ViewportPlayerProps {
  component: ComponentType;
  durationInFrames: number;
  compositionWidth: number;
  compositionHeight: number;
  aspectRatio: string;
  fps?: number;
}

export function ViewportPlayer({
  component,
  durationInFrames,
  compositionWidth,
  compositionHeight,
  aspectRatio,
  fps = 20,
}: ViewportPlayerProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<PlayerRef>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (visible) {
          playerRef.current?.play();
        } else {
          playerRef.current?.pause();
        }
      },
      { rootMargin: '120px 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="w-full">
      <Player
        ref={playerRef}
        component={component}
        durationInFrames={durationInFrames}
        fps={fps}
        compositionWidth={compositionWidth}
        compositionHeight={compositionHeight}
        autoPlay
        loop
        style={{ width: '100%', aspectRatio }}
        acknowledgeRemotionLicense
      />
    </div>
  );
}
