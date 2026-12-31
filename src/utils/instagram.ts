export function getEmbedUrl(instagramUrl: string): string | null {
  const match = instagramUrl.match(/instagram\.com\/(p|reel)\/([A-Za-z0-9_-]+)/i);
  if (!match) return null;
  const kind = match[1].toLowerCase() === 'reel' ? 'reel' : 'p';
  return `https://www.instagram.com/${kind}/${match[2]}/embed/`;
}

export function parseProfileInput(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  if (trimmed.includes('instagram.com')) {
    const m = trimmed.match(/instagram\.com\/([A-Za-z0-9._]+)/i);
    if (!m) return null;
    const handle = m[1].replace(/^@+/, '');
    if (!handle || ['p', 'reel', 'reels', 'stories', 'explore'].includes(handle.toLowerCase())) {
      return null;
    }
    return `@${handle}`;
  }

  const clean = trimmed.replace(/^@+/, '');
  if (!/^[A-Za-z0-9._]{1,30}$/.test(clean)) return null;
  return `@${clean}`;
}

export function calcAvgEngagement(
  posts: { likes: number; comments: number }[],
  followers: number,
): number | null {
  if (followers <= 0 || posts.length === 0) return null;
  const total = posts.reduce((acc, p) => acc + p.likes + p.comments, 0);
  return (total / posts.length / followers) * 100;
}

export function formatInt(n: number): string {
  return new Intl.NumberFormat('pt-BR').format(Math.round(n));
}

export function formatPct(n: number | null): string {
  if (n === null || Number.isNaN(n)) return '—';
  return `${n.toFixed(2)}%`;
}
