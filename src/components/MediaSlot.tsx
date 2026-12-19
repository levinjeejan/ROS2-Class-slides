import { useEffect, useState } from 'react';
import { ExternalLink, ImagePlus, Link2, Trash2, Upload, Video, X } from 'lucide-react';
import { ImageAsset } from '../types/course';
import { deleteMediaFromFile, uploadMediaToFile } from '../utils/filePersistence';
import { loadImageUrl } from '../utils/idbMediaStore';
import {
  getHostLabel,
  getVideoEmbedInfo,
  normalizeInputUrl,
  sanitizeExternalHref,
  sanitizeMediaUrl,
} from '../utils/mediaUrl';

interface MediaSlotProps {
  image?: ImageAsset;
  editMode: boolean;
  allowsEmptySlot?: boolean;
  size?: 'hero' | 'medium' | 'small';
  onChangeMedia?: (next: ImageAsset | undefined) => void;
  className?: string;
}

export function MediaSlot({
  image,
  editMode,
  allowsEmptySlot = false,
  size = 'medium',
  onChangeMedia,
  className = '',
}: MediaSlotProps) {
  const [resolvedUrl, setResolvedUrl] = useState<string>('');
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [modalOpen, setModalOpen] = useState(false);

  // Modal draft fields
  const [draftType, setDraftType] = useState<'image' | 'video' | 'link'>(image?.type ?? 'image');
  const [draftUrl, setDraftUrl] = useState(image?.url ?? '');
  const [draftAlt, setDraftAlt] = useState(image?.alt ?? '');
  const [draftCredit, setDraftCredit] = useState(image?.credit ?? '');
  const [draftFit, setDraftFit] = useState<'cover' | 'contain'>(image?.fit ?? 'cover');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    let active = true;
    let objectUrlToRevoke: string | null = null;

    if (!image?.url) {
      setResolvedUrl('');
      setStatus('error');
      return;
    }

    const safeUrl =
      image.type === 'link' ? sanitizeExternalHref(image.url) : sanitizeMediaUrl(image.url);
    if (!safeUrl) {
      setResolvedUrl('');
      setStatus('error');
      return;
    }

    if (image.type === 'video' || image.type === 'link') {
      setResolvedUrl(safeUrl);
      setStatus('loaded');
      return;
    }

    setStatus('loading');
    loadImageUrl(safeUrl)
      .then((url) => {
        if (!active) {
          if (url.startsWith('blob:')) URL.revokeObjectURL(url);
          return;
        }
        if (url.startsWith('blob:')) objectUrlToRevoke = url;
        setResolvedUrl(url);
      })
      .catch(() => {
        if (active) setStatus('error');
      });

    return () => {
      active = false;
      if (objectUrlToRevoke) URL.revokeObjectURL(objectUrlToRevoke);
    };
  }, [image?.url, image?.type]);

  const openEditor = () => {
    setDraftType(image?.type ?? 'image');
    setDraftUrl(image?.url ?? '');
    setDraftAlt(image?.alt ?? '');
    setDraftCredit(image?.credit ?? '');
    setDraftFit(image?.fit ?? 'cover');
    setUploadError('');
    setModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    try {
      const uploaded = await uploadMediaToFile(file);
      setDraftType(uploaded.type);
      setDraftUrl(uploaded.url);
      if (!draftAlt) setDraftAlt(file.name.replace(/\.[^.]+$/, ''));
      if (!draftCredit) {
        setDraftCredit(uploaded.storedOnDisk ? 'Saved file' : 'Saved in browser');
      }
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSaveModal = () => {
    if (!onChangeMedia) return;
    const raw = draftUrl.trim();
    if (!raw) {
      if (image?.url) void deleteMediaFromFile(image.url);
      onChangeMedia(undefined);
      setModalOpen(false);
      return;
    }

    const normalized = normalizeInputUrl(raw);
    const safeUrl =
      draftType === 'link' ? sanitizeExternalHref(normalized) : sanitizeMediaUrl(normalized);
    if (!safeUrl) {
      setUploadError('Please enter a valid http(s) link or upload a file.');
      return;
    }

    if (image?.url && image.url !== safeUrl) {
      void deleteMediaFromFile(image.url);
    }

    onChangeMedia({
      type: draftType,
      url: safeUrl,
      alt:
        draftAlt.trim() ||
        (draftType === 'link'
          ? getHostLabel(safeUrl)
          : draftType === 'video'
            ? 'Embedded video'
            : 'Slide image'),
      credit:
        draftCredit.trim() ||
        (draftType === 'video'
          ? getVideoEmbedInfo(safeUrl)?.providerLabel ?? 'Video'
          : draftType === 'link'
            ? getHostLabel(safeUrl)
            : 'Instructor media'),
      sourcePage: sanitizeExternalHref(safeUrl) ?? '#',
      fit: draftFit,
    });
    setModalOpen(false);
  };

  const handleRemove = () => {
    if (image?.url) void deleteMediaFromFile(image.url);
    onChangeMedia?.(undefined);
    setModalOpen(false);
  };

  const heightClasses =
    size === 'hero'
      ? 'h-64 md:h-[340px]'
      : size === 'small'
        ? 'h-40 md:h-48'
        : 'h-56 md:h-72';

  if (!image) {
    if (!editMode || !allowsEmptySlot) return null;
    return (
      <>
        <button
          type="button"
          onClick={openEditor}
          className={`flex ${heightClasses} w-full flex-col items-center justify-center gap-3 rounded-[24px] border border-dashed border-[#B3B7C0] bg-[#EAEBEC]/60 p-6 text-[#54575F] hover:border-[#F2541B] hover:text-[#262626] transition-colors cursor-pointer ${className}`}
        >
          <ImagePlus className="h-8 w-8" />
          <span className="text-lg font-medium">Add link, image, or video</span>
        </button>
        {modalOpen && renderModal()}
      </>
    );
  }

  const isVideo = image.type === 'video';
  const isLink = image.type === 'link';
  const videoInfo = isVideo ? getVideoEmbedInfo(resolvedUrl || image.url) : null;
  const safeSourceHref = sanitizeExternalHref(image.sourcePage || image.url);
  const isSvg = !isVideo && !isLink && image.url.toLowerCase().endsWith('.svg');
  const fitClass = image.fit === 'contain' || isSvg ? 'object-contain p-5 bg-[#EFF0F2]' : 'object-cover';

  function renderModal() {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#262626]/35 p-4 backdrop-blur-sm"
        onClick={() => setModalOpen(false)}
      >
        <div
          className="apple-card w-full max-w-lg p-7 flex flex-col gap-5"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label="Edit slide media"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-semibold text-[#262626]">Media Slot</h3>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close media editor"
              className="rounded-full p-2 text-[#54575F] hover:bg-[#E4E5E7] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex gap-2">
            {(
              [
                { id: 'image', label: 'Image' },
                { id: 'video', label: 'Video' },
                { id: 'link', label: 'Link' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setDraftType(tab.id);
                  setUploadError('');
                }}
                className={`flex-1 rounded-full py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  draftType === tab.id
                    ? 'bg-[#262626] text-[#EAEBEC]'
                    : 'bg-[#E4E5E7] text-[#262626]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-[#54575F]">
            <span>
              {draftType === 'video'
                ? 'YouTube, Vimeo, Loom, Drive, or MP4 URL'
                : draftType === 'link'
                  ? 'Web link URL'
                  : 'Image URL or uploaded file'}
            </span>
            <div className="flex items-center gap-2">
              <Link2 className="h-4 w-4 shrink-0" />
              <input
                type="text"
                value={draftUrl}
                onKeyDown={(e) => e.stopPropagation()}
                onChange={(e) => {
                  setDraftUrl(e.target.value);
                  setUploadError('');
                }}
                placeholder={
                  draftType === 'video'
                    ? 'https://www.youtube.com/watch?v=...'
                    : draftType === 'link'
                      ? 'https://docs.ros.org/...'
                      : 'https://upload.wikimedia.org/...'
                }
                className="w-full rounded-[16px] border border-[#D1D3D6] bg-[#E4E5E7] px-3.5 py-2.5 text-base text-[#262626]"
              />
            </div>
          </label>

          {draftType !== 'link' && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 rounded-full border border-[#D1D3D6] bg-[#E4E5E7] hover:bg-[#DCDDE0] px-4 py-2 text-sm font-semibold text-[#262626] cursor-pointer">
                <Upload className="h-4 w-4" />
                <span>
                  {uploading
                    ? 'Saving...'
                    : draftType === 'video'
                      ? 'Upload Video'
                      : 'Upload Image'}
                </span>
                <input
                  type="file"
                  accept={
                    draftType === 'video'
                      ? 'video/mp4,video/webm,video/quicktime'
                      : 'image/png,image/jpeg,image/webp,image/gif,image/avif'
                  }
                  onChange={(e) => void handleFileUpload(e)}
                  className="hidden"
                />
              </label>

              {draftType === 'image' && (
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-[#54575F]">Fit:</span>
                  <button
                    type="button"
                    onClick={() => setDraftFit('cover')}
                    className={`rounded-full px-3.5 py-1.5 font-medium cursor-pointer ${
                      draftFit === 'cover' ? 'bg-[#262626] text-[#EAEBEC]' : 'bg-[#E4E5E7] text-[#262626]'
                    }`}
                  >
                    Cover
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraftFit('contain')}
                    className={`rounded-full px-3.5 py-1.5 font-medium cursor-pointer ${
                      draftFit === 'contain' ? 'bg-[#262626] text-[#EAEBEC]' : 'bg-[#E4E5E7] text-[#262626]'
                    }`}
                  >
                    Contain
                  </button>
                </div>
              )}
            </div>
          )}

          {uploadError && <p className="text-sm text-[#B91C1C]">{uploadError}</p>}

          <label className="flex flex-col gap-1.5 text-sm font-medium text-[#54575F]">
            <span>{draftType === 'link' ? 'Title' : 'Title or alt text'}</span>
            <input
              type="text"
              value={draftAlt}
              onKeyDown={(e) => e.stopPropagation()}
              onChange={(e) => setDraftAlt(e.target.value)}
              placeholder={
                draftType === 'link' ? 'ROS 2 documentation' : 'Describe the image or video'
              }
              className="w-full rounded-[16px] border border-[#D1D3D6] bg-[#E4E5E7] px-3.5 py-2.5 text-base text-[#262626]"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-[#54575F]">
            <span>{draftType === 'link' ? 'Short note or source' : 'Credit'}</span>
            <input
              type="text"
              value={draftCredit}
              onKeyDown={(e) => e.stopPropagation()}
              onChange={(e) => setDraftCredit(e.target.value)}
              placeholder="Wikimedia Commons"
              className="w-full rounded-[16px] border border-[#D1D3D6] bg-[#E4E5E7] px-3.5 py-2.5 text-base text-[#262626]"
            />
          </label>

          <div className="flex items-center justify-between pt-2">
            {image ? (
              <button
                type="button"
                onClick={handleRemove}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[#B91C1C] hover:bg-[#FEE2E2] cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
                <span>Remove</span>
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full bg-[#E4E5E7] px-5 py-2.5 text-sm font-semibold text-[#262626] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveModal}
                disabled={uploading}
                className="rounded-full bg-[#F2541B] hover:bg-[#D94612] disabled:opacity-50 px-6 py-2.5 text-sm font-semibold text-[#EAEBEC] cursor-pointer"
              >
                Save Media
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <figure className={`flex flex-col gap-2 ${className}`}>
      <div
        onClick={editMode ? openEditor : undefined}
        className={`relative w-full ${heightClasses} overflow-hidden rounded-[24px] border border-[#D1D3D6] bg-[#EFF0F2] shadow-[0_18px_40px_-14px_rgba(38,38,38,0.08)] ${
          editMode ? 'cursor-pointer group' : ''
        }`}
      >
        {isLink ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAEBEC] border border-[#D1D3D6] text-[#F2541B]">
              <Link2 className="h-6 w-6" />
            </div>
            <p className="max-w-sm text-lg font-semibold text-[#262626]">{image.alt}</p>
            <span className="text-sm text-[#54575F]">{image.credit}</span>
            {!editMode && safeSourceHref && (
              <a
                href={safeSourceHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[#262626] px-4 py-2 text-sm font-semibold text-[#EAEBEC] hover:bg-[#F2541B] transition-colors"
              >
                <span>Open link</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        ) : isVideo ? (
          videoInfo?.mode === 'iframe' ? (
            <iframe
              src={videoInfo.src}
              title={image.alt}
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : videoInfo?.mode === 'video' ? (
            <video
              src={videoInfo.src}
              controls
              preload="metadata"
              className="h-full w-full bg-[#1C1C1E] object-contain"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-[#54575F]">
              <Video className="h-8 w-8 text-[#F2541B]" />
              <p className="text-lg font-medium text-[#262626]">{image.alt}</p>
              {!editMode && safeSourceHref && (
                <a
                  href={safeSourceHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#262626] px-4 py-2 text-sm font-semibold text-[#EAEBEC] hover:bg-[#F2541B] transition-colors"
                >
                  <span>Open video</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )
        ) : (
          <>
            {status !== 'loaded' && (
              <div
                className={`absolute inset-0 flex flex-col items-center justify-center p-6 text-center ${
                  status === 'loading' ? 'animate-pulse bg-[#DCDDE0]' : 'bg-[#E4E5E7]'
                }`}
              >
                {status === 'error' && (
                  <>
                    <p className="max-w-sm text-lg font-medium text-[#262626]">{image.alt}</p>
                    <span className="mt-1 text-sm text-[#54575F]">{image.credit}</span>
                  </>
                )}
              </div>
            )}

            {status !== 'error' && resolvedUrl && (
              <img
                src={resolvedUrl}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onLoad={() => setStatus('loaded')}
                onError={() => setStatus('error')}
                className={`h-full w-full transition-opacity duration-300 ${fitClass} ${
                  status === 'loaded' ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}
          </>
        )}

        {editMode && (
          <div className="absolute right-3 top-3 rounded-full bg-[#262626]/85 px-3.5 py-1.5 text-xs font-semibold text-[#EAEBEC] opacity-90 group-hover:bg-[#F2541B] transition-colors">
            Replace media
          </div>
        )}
      </div>

      <figcaption className="flex items-center justify-end px-2 text-xs font-medium text-[#54575F]">
        {safeSourceHref ? (
          <a
            href={safeSourceHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#262626] hover:underline"
          >
            {isLink ? 'Link' : isVideo ? 'Video' : 'Image'}: {image.credit}
          </a>
        ) : (
          <span>
            {isLink ? 'Link' : isVideo ? 'Video' : 'Image'}: {image.credit}
          </span>
        )}
      </figcaption>

      {modalOpen && renderModal()}
    </figure>
  );
}
