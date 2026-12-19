export interface VideoEmbedInfo {
  mode: 'iframe' | 'video' | 'link';
  src: string;
  providerLabel: string;
}

const SAFE_LOCAL_PREFIXES = ['/api/media/', '/src/assets/', 'idb://'];
const DIRECT_VIDEO_EXT_RE = /\.(mp4|webm|ogg|mov)(\?.*|#.*)?$/i;
const SAFE_YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{6,20}$/;
const SAFE_VIMEO_ID_RE = /^\d{4,15}$/;
const SAFE_LOOM_ID_RE = /^[a-f0-9-]{8,64}$/i;
const SAFE_DRIVE_ID_RE = /^[A-Za-z0-9_-]{10,80}$/;

export function normalizeInputUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (SAFE_LOCAL_PREFIXES.some((prefix) => trimmed.startsWith(prefix))) {
    return trimmed;
  }
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    return trimmed;
  }
  // Allow users to paste "youtube.com/..." or "example.com/..." without protocol.
  if (/^[\w-]+(\.[\w-]+)+([/?#].*)?$/.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

export function sanitizeMediaUrl(raw: string): string | null {
  const normalized = normalizeInputUrl(raw);
  if (!normalized) return null;

  if (normalized.startsWith('/api/media/') || normalized.startsWith('/src/assets/')) {
    if (normalized.includes('..') || normalized.includes('\\')) return null;
    return normalized;
  }
  if (normalized.startsWith('idb://')) {
    return /^idb:\/\/[a-zA-Z0-9._-]+$/.test(normalized) ? normalized : null;
  }

  try {
    const parsed = new URL(normalized);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function sanitizeExternalHref(raw: string): string | null {
  const normalized = normalizeInputUrl(raw);
  if (!normalized) return null;

  if (normalized.startsWith('/api/media/') && !normalized.includes('..') && !normalized.includes('\\')) {
    return normalized;
  }

  try {
    const parsed = new URL(normalized);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function getHostLabel(rawUrl: string): string {
  const safe = sanitizeExternalHref(rawUrl);
  if (!safe) return 'Link';
  if (safe.startsWith('/api/media/')) return 'Saved file';
  try {
    return new URL(safe).hostname.replace(/^www\./i, '');
  } catch {
    return 'Link';
  }
}

export function getVideoEmbedInfo(rawUrl: string): VideoEmbedInfo | null {
  const safe = sanitizeMediaUrl(rawUrl);
  if (!safe) return null;

  if (DIRECT_VIDEO_EXT_RE.test(safe)) {
    return {
      mode: 'video',
      src: safe,
      providerLabel: safe.startsWith('/api/media/') ? 'Saved video' : 'Video file',
    };
  }

  if (!safe.startsWith('http')) {
    return null;
  }

  try {
    const parsed = new URL(safe);
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0] ?? '';
      if (SAFE_YOUTUBE_ID_RE.test(id)) {
        return {
          mode: 'iframe',
          src: `https://www.youtube-nocookie.com/embed/${id}`,
          providerLabel: 'YouTube',
        };
      }
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      let id = '';
      if (parsed.pathname.startsWith('/embed/')) {
        id = parsed.pathname.split('/')[2] ?? '';
      } else if (parsed.pathname.startsWith('/shorts/')) {
        id = parsed.pathname.split('/')[2] ?? '';
      } else if (parsed.pathname === '/watch') {
        id = parsed.searchParams.get('v') ?? '';
      }
      if (SAFE_YOUTUBE_ID_RE.test(id)) {
        return {
          mode: 'iframe',
          src: `https://www.youtube-nocookie.com/embed/${id}`,
          providerLabel: 'YouTube',
        };
      }
    }

    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const parts = parsed.pathname.split('/').filter(Boolean);
      const id = parts[parts.length - 1] ?? '';
      if (SAFE_VIMEO_ID_RE.test(id)) {
        return {
          mode: 'iframe',
          src: `https://player.vimeo.com/video/${id}`,
          providerLabel: 'Vimeo',
        };
      }
    }

    if (host === 'loom.com') {
      const match = parsed.pathname.match(/^\/(?:share|embed)\/([a-f0-9-]{8,64})/i);
      const id = match?.[1] ?? '';
      if (SAFE_LOOM_ID_RE.test(id)) {
        return {
          mode: 'iframe',
          src: `https://www.loom.com/embed/${id}`,
          providerLabel: 'Loom',
        };
      }
    }

    if (host === 'drive.google.com') {
      const match = parsed.pathname.match(/^\/file\/d\/([A-Za-z0-9_-]{10,80})/);
      const id = match?.[1] ?? '';
      if (SAFE_DRIVE_ID_RE.test(id)) {
        return {
          mode: 'iframe',
          src: `https://drive.google.com/file/d/${id}/preview`,
          providerLabel: 'Google Drive',
        };
      }
    }

    return {
      mode: 'link',
      src: safe,
      providerLabel: getHostLabel(safe),
    };
  } catch {
    return null;
  }
}
