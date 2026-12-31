import { useRef, type HTMLAttributes, type PointerEvent } from 'react';
import type { GlowColor } from '../types';

export interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  glow?: GlowColor;
  clickable?: boolean;
}

export function SpotlightCard({
  glow = 'ciano',
  clickable = false,
  className = '',
  onPointerMove,
  children,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'touch' && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }
    onPointerMove?.(e);
  }

  const classes = [
    'spotlight',
    `glow-${glow}`,
    clickable ? 'cursor-pointer transition-transform duration-150 active:scale-[0.99]' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={ref}
      className={classes}
      onPointerMove={handlePointerMove}
      tabIndex={clickable ? 0 : rest.tabIndex}
      {...rest}
    >
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}
