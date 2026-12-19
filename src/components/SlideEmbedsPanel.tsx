import { useEffect, useState } from 'react';
import {
  ExternalLink,
  Image as ImageIcon,
  Link2,
  Pencil,
  Plus,
  Trash2,
  Upload,
  Video,
  X,
} from 'lucide-react';
import { SlideEmbedItem } from '../types/course';
import { deleteMediaFromFile, uploadMediaToFile } from '../utils/filePersistence';
import { loadImageUrl } from '../utils/idbMediaStore';
import {
  getHostLabel,
  getVideoEmbedInfo,
  normalizeInputUrl,
  sanitizeExternalHref,
  sanitizeMediaUrl,
} from '../utils/mediaUrl';

interface SlideEmbedsPanelProps {
  embeds?: SlideEmbedItem[];
  editMode: boolean;
  onChangeEmbeds: (next: SlideEmbedItem[]) => void;
}

function EmbedImageThumb({ item }: { item: SlideEmbedItem }) {
  const [resolvedUrl, setResolvedUrl] = useState('');
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  useEffect(() => {
    let active = true;
    let objectUrlToRevoke: string | null = null;
    const safeUrl = sanitizeMediaUrl(item.url);
    if (!safeUrl) {
      setResolvedUrl('');
      setStatus('error');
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
  }, [item.url]);

  const isSvg = item.url.toLowerCase().endsWith('.svg');
  const fitClass = item.fit === 'contain' || isSvg ? 'object-contain p-3 bg-[#EFF0F2]' : 'object-cover';

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-[18px] border border-[#D1D3D6] bg-[#EFF0F2]">
      {status !== 'loaded' && (
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center p-4 text-center ${
            status === 'loading' ? 'animate-pulse bg-[#DCDDE0]' : 'bg-[#E4E5E7]'
          }`}
        >
          {status === 'error' && (
            <span className="text-sm font-medium text-[#54575F]">Image could not load</span>
          )}
        </div>
      )}
      {status !== 'error' && resolvedUrl && (
        <img
          src={resolvedUrl}
          alt={item.title}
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
    </div>
  );
}

export function SlideEmbedsPanel({ embeds = [], editMode, onChangeEmbeds }: SlideEmbedsPanelProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [draftType, setDraftType] = useState<'link' | 'image' | 'video'>('link');
  const [draftUrl, setDraftUrl] = useState('');
  const [draftTitle, setDraftTitle] = useState('');
  const [draftDescription, setDraftDescription] = useState('');
  const [draftCredit, setDraftCredit] = useState('');
  const [draftFit, setDraftFit] = useState<'cover' | 'contain'>('cover');
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (embeds.length === 0 && !editMode) {
    return null;
  }

  const openAddModal = (defaultType: 'link' | 'image' | 'video' = 'link') => {
    setEditingId(null);
    setDraftType(defaultType);
    setDraftUrl('');
    setDraftTitle('');
    setDraftDescription('');
    setDraftCredit('');
    setDraftFit('cover');
    setErrorMsg('');
    setModalOpen(true);
  };

  const openEditModal = (item: SlideEmbedItem) => {
    setEditingId(item.id);
    setDraftType(item.type);
    setDraftUrl(item.url);
    setDraftTitle(item.title);
    setDraftDescription(item.description ?? '');
    setDraftCredit(item.credit ?? '');
    setDraftFit(item.fit ?? 'cover');
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrorMsg('');
    try {
      const uploaded = await uploadMediaToFile(file);
      setDraftType(uploaded.type);
      setDraftUrl(uploaded.url);
      if (!draftTitle) setDraftTitle(file.name.replace(/\.[^.]+$/, ''));
      if (!draftCredit) {
        setDraftCredit(uploaded.storedOnDisk ? 'Saved file' : 'Saved in browser');
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = () => {
    const rawUrl = draftUrl.trim();
    if (!rawUrl) {
      setErrorMsg('Please paste a URL or upload a file.');
      return;
    }

    const normalized = normalizeInputUrl(rawUrl);
    const safeUrl =
      draftType === 'link' ? sanitizeExternalHref(normalized) : sanitizeMediaUrl(normalized);
    if (!safeUrl) {
      setErrorMsg('Please enter a valid http(s) address or upload a supported file.');
      return;
    }

    const previous = editingId ? embeds.find((item) => item.id === editingId) : undefined;
    if (previous && previous.url !== safeUrl) {
      void deleteMediaFromFile(previous.url);
    }

    const nextItem: SlideEmbedItem = {
      id: editingId ?? `emb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: draftType,
      url: safeUrl,
      title:
        draftTitle.trim() ||
        (draftType === 'link'
          ? getHostLabel(safeUrl)
          : draftType === 'video'
            ? 'Embedded video'
            : 'Embedded image'),
      description: draftDescription.trim() || undefined,
      credit:
        draftCredit.trim() ||
        (draftType === 'video'
          ? getVideoEmbedInfo(safeUrl)?.providerLabel ?? 'Video'
          : draftType === 'link'
            ? getHostLabel(safeUrl)
            : undefined),
      fit: draftType === 'image' ? draftFit : undefined,
    };

    if (editingId) {
      onChangeEmbeds(embeds.map((item) => (item.id === editingId ? nextItem : item)));
    } else {
      onChangeEmbeds([...embeds, nextItem]);
    }
    setModalOpen(false);
  };

  const handleRemove = (item: SlideEmbedItem) => {
    void deleteMediaFromFile(item.url);
    onChangeEmbeds(embeds.filter((entry) => entry.id !== item.id));
  };

  const gridClass =
    embeds.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2';

  return (
    <section className="flex flex-col gap-3" aria-label="Attached slide resources">
      {embeds.length > 0 && (
        <div className={`grid gap-4 ${gridClass}`}>
          {embeds.map((item) => {
            const safeHref = sanitizeExternalHref(item.url);
            const videoInfo = item.type === 'video' ? getVideoEmbedInfo(item.url) : null;

            return (
              <div
                key={item.id}
                className="apple-card relative flex flex-col gap-3 p-4 transition-shadow"
              >
                {editMode && (
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#E4E5E7] hover:bg-[#D1D3D6] px-2.5 py-1 text-xs font-semibold text-[#262626] cursor-pointer"
                    >
                      <Pencil className="h-3 w-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemove(item)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#FEE2E2] hover:bg-[#FECACA] px-2.5 py-1 text-xs font-semibold text-[#B91C1C] cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Remove</span>
                    </button>
                  </div>
                )}

                {item.type === 'image' && (
                  <figure className="flex flex-col gap-2">
                    <EmbedImageThumb item={item} />
                    <figcaption className="flex items-start justify-between gap-3 px-1">
                      <div>
                        <p className="text-sm font-semibold text-[#262626]">{item.title}</p>
                        {item.description && (
                          <p className="text-xs text-[#54575F]">{item.description}</p>
                        )}
                      </div>
                      {safeHref && (
                        <a
                          href={safeHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 text-xs font-medium text-[#54575F] hover:text-[#262626] hover:underline"
                        >
                          {item.credit || 'Open'}
                        </a>
                      )}
                    </figcaption>
                  </figure>
                )}

                {item.type === 'video' && (
                  <div className="flex flex-col gap-2">
                    {videoInfo?.mode === 'iframe' ? (
                      <div className="aspect-video w-full overflow-hidden rounded-[18px] border border-[#D1D3D6] bg-[#1C1C1E]">
                        <iframe
                          src={videoInfo.src}
                          title={item.title}
                          className="h-full w-full"
                          loading="lazy"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    ) : videoInfo?.mode === 'video' ? (
                      <div className="aspect-video w-full overflow-hidden rounded-[18px] border border-[#D1D3D6] bg-[#1C1C1E]">
                        <video
                          src={videoInfo.src}
                          controls
                          preload="metadata"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ) : (
                      safeHref && (
                        <a
                          href={safeHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-3 rounded-[18px] border border-[#D1D3D6] bg-[#EFF0F2] px-4 py-3.5 hover:border-[#F2541B] transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <Video className="h-5 w-5 text-[#F2541B]" />
                            <span className="text-sm font-semibold text-[#262626]">
                              {item.title}
                            </span>
                          </div>
                          <ExternalLink className="h-4 w-4 text-[#54575F]" />
                        </a>
                      )
                    )}
                    <div className="flex items-start justify-between gap-3 px-1">
                      <div>
                        <p className="text-sm font-semibold text-[#262626]">{item.title}</p>
                        {item.description && (
                          <p className="text-xs text-[#54575F]">{item.description}</p>
                        )}
                      </div>
                      {safeHref && (
                        <a
                          href={safeHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 inline-flex items-center gap-1 text-xs font-medium text-[#54575F] hover:text-[#262626] hover:underline"
                        >
                          <span>{item.credit || videoInfo?.providerLabel || 'Open'}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {item.type === 'link' && safeHref && (
                  <a
                    href={safeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 rounded-[16px] p-1 hover:bg-[#E4E5E7]/60 transition-colors"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D1D3D6] bg-[#EFF0F2] text-[#F2541B]">
                      <Link2 className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-[#262626] group-hover:text-[#F2541B] transition-colors">
                          {item.title}
                        </p>
                        <ExternalLink className="h-4 w-4 shrink-0 text-[#9EA3A8] group-hover:text-[#262626]" />
                      </div>
                      {item.description && (
                        <p className="mt-0.5 text-xs leading-relaxed text-[#54575F]">
                          {item.description}
                        </p>
                      )}
                      <span className="mt-1 inline-block text-xs font-medium text-[#9EA3A8]">
                        {item.credit || getHostLabel(safeHref)}
                      </span>
                    </div>
                  </a>
                )}
              </div>
            );
          })}
        </div>
      )}

      {editMode && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => openAddModal('link')}
            className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#B3B7C0] bg-[#EFF0F2]/80 hover:border-[#F2541B] hover:text-[#262626] px-4 py-1.5 text-xs font-semibold text-[#54575F] transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <Link2 className="h-3.5 w-3.5" />
            <span>Add link</span>
          </button>
          <button
            type="button"
            onClick={() => openAddModal('image')}
            className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#B3B7C0] bg-[#EFF0F2]/80 hover:border-[#F2541B] hover:text-[#262626] px-4 py-1.5 text-xs font-semibold text-[#54575F] transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <ImageIcon className="h-3.5 w-3.5" />
            <span>Add image</span>
          </button>
          <button
            type="button"
            onClick={() => openAddModal('video')}
            className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#B3B7C0] bg-[#EFF0F2]/80 hover:border-[#F2541B] hover:text-[#262626] px-4 py-1.5 text-xs font-semibold text-[#54575F] transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <Video className="h-3.5 w-3.5" />
            <span>Add video</span>
          </button>
        </div>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#262626]/35 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="apple-card flex w-full max-w-lg flex-col gap-4 p-7"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={editingId ? 'Edit embedded item' : 'Embed link, image, or video'}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-[#262626]">
                {editingId ? 'Edit Embed' : 'Embed on This Slide'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close embed editor"
                className="rounded-full p-2 text-[#54575F] hover:bg-[#E4E5E7] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex gap-2">
              {(
                [
                  { id: 'link', label: 'Link' },
                  { id: 'image', label: 'Image' },
                  { id: 'video', label: 'Video' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setDraftType(tab.id);
                    setErrorMsg('');
                  }}
                  className={`flex-1 rounded-full py-2 text-sm font-medium transition-colors cursor-pointer ${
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
                {draftType === 'link'
                  ? 'Web link URL'
                  : draftType === 'video'
                    ? 'YouTube, Vimeo, Loom, Drive, or MP4 URL'
                    : 'Image URL or uploaded file'}
              </span>
              <input
                type="text"
                value={draftUrl}
                onKeyDown={(e) => e.stopPropagation()}
                onChange={(e) => {
                  setDraftUrl(e.target.value);
                  setErrorMsg('');
                }}
                placeholder={
                  draftType === 'link'
                    ? 'https://docs.ros.org/...'
                    : draftType === 'video'
                      ? 'https://www.youtube.com/watch?v=...'
                      : 'https://upload.wikimedia.org/...'
                }
                className="w-full rounded-[14px] border border-[#D1D3D6] bg-[#E4E5E7] px-3.5 py-2.5 text-base text-[#262626]"
              />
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
                        draftFit === 'cover'
                          ? 'bg-[#262626] text-[#EAEBEC]'
                          : 'bg-[#E4E5E7] text-[#262626]'
                      }`}
                    >
                      Cover
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraftFit('contain')}
                      className={`rounded-full px-3.5 py-1.5 font-medium cursor-pointer ${
                        draftFit === 'contain'
                          ? 'bg-[#262626] text-[#EAEBEC]'
                          : 'bg-[#E4E5E7] text-[#262626]'
                      }`}
                    >
                      Contain
                    </button>
                  </div>
                )}
              </div>
            )}

            {errorMsg && <p className="text-sm text-[#B91C1C]">{errorMsg}</p>}

            <label className="flex flex-col gap-1.5 text-sm font-medium text-[#54575F]">
              <span>Title</span>
              <input
                type="text"
                value={draftTitle}
                onKeyDown={(e) => e.stopPropagation()}
                onChange={(e) => setDraftTitle(e.target.value)}
                placeholder={
                  draftType === 'link'
                    ? 'ROS 2 official guide'
                    : draftType === 'video'
                      ? 'Watch robot arm move'
                      : 'Lab setup photo'
                }
                className="w-full rounded-[14px] border border-[#D1D3D6] bg-[#E4E5E7] px-3.5 py-2.5 text-base text-[#262626]"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-medium text-[#54575F]">
              <span>Short note (optional)</span>
              <input
                type="text"
                value={draftDescription}
                onKeyDown={(e) => e.stopPropagation()}
                onChange={(e) => setDraftDescription(e.target.value)}
                placeholder="One line explaining what to notice"
                className="w-full rounded-[14px] border border-[#D1D3D6] bg-[#E4E5E7] px-3.5 py-2.5 text-base text-[#262626]"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-medium text-[#54575F]">
              <span>Source / credit (optional)</span>
              <input
                type="text"
                value={draftCredit}
                onKeyDown={(e) => e.stopPropagation()}
                onChange={(e) => setDraftCredit(e.target.value)}
                placeholder="YouTube, Wikimedia, or lab photo"
                className="w-full rounded-[14px] border border-[#D1D3D6] bg-[#E4E5E7] px-3.5 py-2.5 text-base text-[#262626]"
              />
            </label>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full bg-[#E4E5E7] px-5 py-2.5 text-sm font-semibold text-[#262626] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={uploading}
                className="rounded-full bg-[#F2541B] hover:bg-[#D94612] disabled:opacity-50 px-6 py-2.5 text-sm font-semibold text-[#EAEBEC] cursor-pointer"
              >
                Save Embed
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
