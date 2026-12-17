import { Check, Plus, X } from 'lucide-react';
import { MindMapSlide } from '../types/course';
import { EditableText } from './EditableText';

interface MindMapSlideViewProps {
  slide: MindMapSlide;
  revealedCount: number;
  editMode: boolean;
  onRevealNext: () => void;
  onRevealAll: () => void;
  onUpdateSlide: (patch: Partial<MindMapSlide>) => void;
}

export function MindMapSlideView({
  slide,
  revealedCount,
  editMode,
  onRevealNext,
  onRevealAll,
  onUpdateSlide,
}: MindMapSlideViewProps) {
  const total = slide.branches.length;
  const visibleCount = slide.isRecap || editMode ? total : Math.min(revealedCount, total);
  const allRevealed = visibleCount >= total;

  const cx = 420;
  const cy = 200;
  const rx = 258;
  const ry = 128;

  const nodePositions = slide.branches.map((_, idx) => {
    const angleDeg = -145 + (360 / Math.max(total, 1)) * idx;
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: cx + rx * Math.cos(rad),
      y: cy + ry * Math.sin(rad),
    };
  });

  const handleAddBranch = () => {
    if (slide.branches.length >= 6) return;
    const next = [
      ...slide.branches,
      { id: `b-${Date.now()}`, label: 'New Topic', sessionTag: 'S1' },
    ];
    onUpdateSlide({ branches: next });
  };

  const handleUpdateBranch = (id: string, label: string) => {
    onUpdateSlide({
      branches: slide.branches.map((b) => (b.id === id ? { ...b, label } : b)),
    });
  };

  const handleRemoveBranch = (id: string) => {
    if (slide.branches.length <= 2) return;
    onUpdateSlide({
      branches: slide.branches.filter((b) => b.id !== id),
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex-1 min-w-[280px]">
          <p className="text-lg font-medium text-[#54575F]">{slide.subtitle}</p>
          <EditableText
            as="h1"
            value={slide.title}
            editMode={editMode}
            onChange={(title) => onUpdateSlide({ title })}
            className="mt-1 text-[52px] md:text-[64px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
          />
        </div>

        {editMode ? (
          slide.branches.length < 6 && (
            <button
              type="button"
              onClick={handleAddBranch}
              className="inline-flex items-center gap-2 rounded-full border border-[#D1D3D6] bg-[#EFF0F2] px-5 py-2.5 text-base font-semibold text-[#262626] hover:border-[#262626] transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add Branch</span>
            </button>
          )
        ) : (
          !slide.isRecap &&
          !allRevealed && (
            <div className="flex items-center gap-3">
              <span className="text-lg font-medium text-[#54575F] tabular-nums">
                {visibleCount} / {total}
              </span>
              <button
                type="button"
                onClick={onRevealNext}
                className="rounded-full bg-[#F2541B] hover:bg-[#D94612] px-6 py-2.5 text-base font-semibold text-[#EAEBEC] transition-colors cursor-pointer"
              >
                Next Branch
              </button>
              <button
                type="button"
                onClick={onRevealAll}
                className="rounded-full border border-[#D1D3D6] bg-[#EFF0F2] hover:bg-[#E4E5E7] px-5 py-2.5 text-base font-medium text-[#262626] transition-colors cursor-pointer"
              >
                Show All
              </button>
            </div>
          )
        )}
      </div>

      {/* Compact Centered Mind-Map Card */}
      <div
        onClick={() => {
          if (!editMode && !slide.isRecap && !allRevealed) onRevealNext();
        }}
        className={`apple-card relative mx-auto w-full max-w-[820px] min-h-[350px] md:min-h-[395px] overflow-hidden select-none ${
          !editMode && !slide.isRecap && !allRevealed ? 'cursor-pointer' : ''
        }`}
      >
        {/* Thin Brushed Silver Connector Lines (#9EA3A8) */}
        <svg
          viewBox="0 0 840 400"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full pointer-events-none"
          aria-hidden="true"
        >
          {slide.branches.map((branch, idx) => {
            const isShown = idx < visibleCount;
            const pos = nodePositions[idx];
            const pathD = `M ${cx} ${cy} Q ${(cx + pos.x) / 2} ${cy} ${pos.x} ${pos.y}`;
            return (
              <path
                key={branch.id}
                d={pathD}
                fill="none"
                stroke="#9EA3A8"
                strokeWidth={isShown ? 1.65 : 1}
                strokeDasharray={isShown ? undefined : '4 6'}
                opacity={isShown ? 0.92 : 0.28}
                className="transition-all duration-300"
              />
            );
          })}
        </svg>

        {/* Center Dark Pill Hub */}
        <div
          style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
          className="absolute z-10 flex items-center justify-center rounded-full bg-[#262626] px-6 py-3.5 shadow-[0_12px_28px_-8px_rgba(38,38,38,0.28)]"
        >
          {editMode ? (
            <input
              type="text"
              value={slide.centerLabel}
              onKeyDown={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => onUpdateSlide({ centerLabel: e.target.value })}
              aria-label="Mind-map center title"
              className="w-44 bg-transparent text-center text-lg md:text-xl font-semibold text-[#EAEBEC] focus:outline-none"
            />
          ) : (
            <span className="text-lg md:text-xl font-semibold tracking-tight text-[#EAEBEC] whitespace-nowrap">
              {slide.centerLabel}
            </span>
          )}
        </div>

        {/* Compact Rounded Branch Pills (syllabus tags remain hidden) */}
        {slide.branches.map((branch, idx) => {
          const isShown = idx < visibleCount;
          const pos = nodePositions[idx];
          const isActive = !slide.isRecap && !editMode && idx === visibleCount - 1;
          const leftPct = (pos.x / 840) * 100;
          const topPct = (pos.y / 400) * 100;

          return (
            <div
              key={branch.id}
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
                transform: `translate(-50%, -50%) scale(${isShown ? 1 : 0.92})`,
              }}
              onClick={(e) => e.stopPropagation()}
              className={`absolute z-10 flex items-center gap-2.5 rounded-full border px-4 py-2 transition-all duration-300 ${
                isShown
                  ? isActive
                    ? 'border-[#F2541B] bg-[#EFF0F2] shadow-[0_10px_24px_-8px_rgba(242,84,27,0.24)] opacity-100'
                    : 'border-[#D1D3D6] bg-[#EFF0F2] shadow-[0_8px_20px_-10px_rgba(38,38,38,0.1)] opacity-100'
                  : 'border-[#D1D3D6] bg-[#E4E5E7]/50 opacity-0 pointer-events-none'
              }`}
            >
              {slide.isRecap && (
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#A4C639] text-[#262626]"
                  aria-label="Covered"
                >
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>
              )}

              {isActive && (
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#F2541B]" aria-hidden="true" />
              )}

              {editMode ? (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={branch.label}
                    onKeyDown={(e) => e.stopPropagation()}
                    onChange={(e) => handleUpdateBranch(branch.id, e.target.value)}
                    aria-label={`Branch ${idx + 1} label`}
                    className="w-32 bg-transparent text-base font-semibold text-[#262626] focus:outline-none"
                  />
                  {slide.branches.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveBranch(branch.id)}
                      aria-label="Remove branch"
                      className="rounded-full p-0.5 text-[#54575F] hover:bg-[#E4E5E7] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              ) : (
                <span className="text-base md:text-lg font-semibold text-[#262626] whitespace-nowrap">
                  {branch.label}
                </span>
              )}
            </div>
          );
        })}

        {!editMode && !slide.isRecap && !allRevealed && (
          <p className="absolute bottom-3.5 left-1/2 -translate-x-1/2 text-sm font-medium text-[#54575F]">
            Press Space or click to reveal next branch
          </p>
        )}

        <span className="absolute bottom-3.5 right-5 text-[11px] font-medium text-[#9EA3A8]">
          Notes by Levin Jeejan
        </span>
      </div>
    </div>
  );
}
