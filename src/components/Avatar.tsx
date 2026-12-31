import { useState } from 'react';

export interface AvatarProps {
  name: string;
  handle: string;
  src?: string;
  size?: number;
}

function getInitials(name: string, handle: string): string {
  const base = (name || handle.replace(/^@/, '')).trim();
  if (!base) return 'IA';
  const parts = base.split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return base.slice(0, 2).toUpperCase();
}

export function Avatar({ name, handle, src, size = 64 }: AvatarProps) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name || handle}
        width={size}
        height={size}
        loading="lazy"
        onError={() => setFailed(true)}
        style={{ width: size, height: size }}
        className="rounded-full object-cover border border-white/20 bg-black/60 shrink-0"
      />
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      aria-label={name || handle}
      className="rounded-full border border-white/20 bg-gradient-to-b from-[#262626] to-[#050505] text-[#e8eaed] font-titulo font-bold flex items-center justify-center shrink-0 select-none text-lg"
    >
      {getInitials(name, handle)}
    </div>
  );
}
