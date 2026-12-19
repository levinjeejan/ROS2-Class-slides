import { CourseCurriculum } from '../types/course';
import { deleteUploadedImage, saveUploadedImage } from './idbMediaStore';

export type SaveTargetStatus = 'idle' | 'saving' | 'saved-file' | 'saved-local' | 'error';

export interface ServerCurriculumResult {
  exists: boolean;
  curriculum: CourseCurriculum | null;
  updatedAt?: string;
}

export async function loadCurriculumFromFile(): Promise<ServerCurriculumResult | null> {
  try {
    const res = await fetch('/api/curriculum', {
      method: 'GET',
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as ServerCurriculumResult;
    if (!data || typeof data.exists !== 'boolean') return null;
    return data;
  } catch {
    return null;
  }
}

export async function saveCurriculumToFile(
  curriculum: CourseCurriculum,
  options?: { preservePaper2IfEmpty?: boolean }
): Promise<{ ok: boolean; updatedAt?: string }> {
  try {
    const res = await fetch('/api/curriculum', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        curriculum,
        preservePaper2IfEmpty: Boolean(options?.preservePaper2IfEmpty),
      }),
    });
    if (!res.ok) return { ok: false };
    const data = (await res.json()) as { ok?: boolean; updatedAt?: string };
    return { ok: Boolean(data?.ok), updatedAt: data?.updatedAt };
  } catch {
    return { ok: false };
  }
}

export async function clearCurriculumFile(): Promise<boolean> {
  try {
    const res = await fetch('/api/curriculum', { method: 'DELETE' });
    return res.ok;
  } catch {
    return false;
  }
}

export async function uploadMediaToFile(
  file: File
): Promise<{ url: string; type: 'image' | 'video'; storedOnDisk: boolean }> {
  const maxBytes = 20 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error('File is too large. Please choose a file under 20 MB.');
  }

  const isVideo = file.type.startsWith('video/');
  const isImage = file.type.startsWith('image/');
  if (!isVideo && !isImage) {
    throw new Error('Please choose an image or video file.');
  }

  try {
    const res = await fetch('/api/media', {
      method: 'POST',
      headers: {
        'Content-Type': file.type || (isVideo ? 'video/mp4' : 'image/png'),
      },
      body: file,
    });
    if (res.ok) {
      const data = (await res.json()) as { url: string; type: 'image' | 'video' };
      if (data?.url) {
        return { url: data.url, type: data.type ?? (isVideo ? 'video' : 'image'), storedOnDisk: true };
      }
    } else if (res.status === 415 || res.status === 413 || res.status === 400) {
      const errData = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(errData.error || 'Unsupported file or upload rejected.');
    }
  } catch (err) {
    if (err instanceof Error && /Unsupported|too large|rejected|match/i.test(err.message)) {
      throw err;
    }
    // Fall through to IndexedDB fallback only for images when server API is unavailable.
  }

  if (isVideo) {
    throw new Error('Could not save video file to disk. Paste a YouTube, Vimeo, or video link instead.');
  }

  const idbUrl = await saveUploadedImage(file);
  return { url: idbUrl, type: 'image', storedOnDisk: false };
}

export async function deleteMediaFromFile(url: string): Promise<void> {
  if (!url) return;
  if (url.startsWith('/api/media/')) {
    const filename = url.slice('/api/media/'.length);
    if (!filename || filename.includes('/') || filename.includes('..')) return;
    try {
      await fetch(`/api/media/${encodeURIComponent(filename)}`, { method: 'DELETE' });
    } catch {
      // Non-fatal cleanup
    }
    return;
  }
  if (url.startsWith('idb://')) {
    await deleteUploadedImage(url);
  }
}
