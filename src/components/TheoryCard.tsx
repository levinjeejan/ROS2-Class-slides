import { lazy, Suspense } from 'react';
import { TeachingLevel, TheorySlide } from '../types/course';
import { EditableText } from './EditableText';

const TheoryDiagram = lazy(() =>
  import('./TheoryDiagrams').then((m) => ({ default: m.TheoryDiagram }))
);

interface TheoryCardProps {
  slide: TheorySlide;
  level: TeachingLevel;
  revealStep: number;
  editMode: boolean;
  onAdvanceReveal: () => void;
  onUpdateSlide: (patch: Partial<TheorySlide>) => void;
}

export function getTheoryMaxSteps(slide: TheorySlide, level: TeachingLevel): number {
  if (level === 'foundation') return 3;
  if (level === 'stretch' && slide.stretchNote) return 5;
  return 4;
}

export function TheoryCard({
  slide,
  level,
  revealStep,
  editMode,
  onAdvanceReveal,
  onUpdateSlide,
}: TheoryCardProps) {
  const maxFields = getTheoryMaxSteps(slide, level);
  const visibleFields = editMode ? (slide.stretchNote || level === 'stretch' ? 5 : 4) : Math.min(Math.max(revealStep, 1), maxFields);

  const wordCount = [
    slide.inPlainWords,
    slide.thinkOfItLike,
    slide.robotExample,
    slide.watchOut,
  ]
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const fields: {
    key: keyof Pick<TheorySlide, 'inPlainWords' | 'thinkOfItLike' | 'robotExample' | 'watchOut' | 'stretchNote'>;
    label: string;
    value: string;
    accent?: 'orange' | 'lime';
  }[] = [
    { key: 'inPlainWords', label: 'In plain words', value: slide.inPlainWords, accent: 'orange' },
    { key: 'thinkOfItLike', label: 'Think of it like', value: slide.thinkOfItLike },
    { key: 'robotExample', label: 'Robot example', value: slide.robotExample },
  ];

  if (level !== 'foundation' || editMode) {
    fields.push({ key: 'watchOut', label: 'Watch out', value: slide.watchOut });
  }

  if ((level === 'stretch' && slide.stretchNote) || editMode) {
    fields.push({
      key: 'stretchNote',
      label: 'Stretch ★',
      value: slide.stretchNote ?? '',
      accent: 'lime',
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex-1 min-w-[260px]">
          <p className="text-lg font-medium text-[#54575F]">Theory Card</p>
          <EditableText
            as="h1"
            value={slide.title}
            editMode={editMode}
            onChange={(title) => onUpdateSlide({ title })}
            className="mt-1 text-[52px] md:text-[68px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
          />
        </div>

        {editMode && (
          <span
            className={`text-sm font-medium tabular-nums ${
              wordCount > 45 ? 'text-[#F2541B]' : 'text-[#54575F]'
            }`}
          >
            {wordCount} / 45 words
          </span>
        )}
      </div>

      <div
        onClick={() => {
          if (!editMode && visibleFields < maxFields) onAdvanceReveal();
        }}
        className={`apple-card p-8 md:p-10 transition-all duration-300 ${
          !editMode && visibleFields < maxFields ? 'cursor-pointer' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className={`${slide.diagramId ? 'lg:col-span-7' : 'lg:col-span-12'} flex flex-col gap-5`}>
            {fields.map((field, idx) => {
              const isVisible = editMode || idx < visibleFields;
              if (!isVisible) return null;

              return (
                <div
                  key={field.key}
                  className="animate-slide-enter flex flex-col gap-1"
                >
                  <span
                    className={`text-base font-semibold ${
                      field.accent === 'orange'
                        ? 'text-[#F2541B]'
                        : field.accent === 'lime'
                          ? 'text-[#6B8A14]'
                          : 'text-[#54575F]'
                    }`}
                  >
                    {field.label}
                  </span>
                  <EditableText
                    value={field.value}
                    editMode={editMode}
                    multiline
                    placeholder={field.key === 'stretchNote' ? 'Optional Stretch ★ robotics note...' : undefined}
                    onChange={(next) => onUpdateSlide({ [field.key]: next })}
                    className="text-[24px] md:text-[26px] font-medium leading-[1.35] text-[#262626]"
                  />
                </div>
              );
            })}

            {!editMode && visibleFields < maxFields && (
              <p className="pt-2 text-base font-medium text-[#54575F]">
                Click or press Space to reveal next ({visibleFields}/{maxFields})
              </p>
            )}
          </div>

          {slide.diagramId && (
            <div className="lg:col-span-5 flex flex-col items-center justify-center gap-2 rounded-[22px] border border-[#D1D3D6] bg-[#E4E5E7]/70 p-6">
              <Suspense
                fallback={
                  <div className="min-h-[180px] w-full animate-pulse rounded-[16px] bg-[#DCDDE0]" />
                }
              >
                <TheoryDiagram diagramId={slide.diagramId} />
              </Suspense>
              <span className="self-end text-[11px] font-medium text-[#9EA3A8]">
                Notes by Levin Jeejan
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
