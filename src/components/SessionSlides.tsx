import { lazy, Suspense, useEffect, useState } from 'react';
import { Check, Eye, EyeOff, Play, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  ChallengeSlide,
  DemoSlide,
  ExamSlide,
  ExitTicketSlide,
  ImageAsset,
  NoteSlide,
  ShipSlide,
  TeachbackSlide,
  TeachingLevel,
  ToolSlide,
} from '../types/course';
import { MediaSlot } from './MediaSlot';
import { CodeCard } from './CodeCard';
import { EditableText } from './EditableText';
import { PythonRunResult, runPythonCode } from '../utils/pyodideRunner';

const TheoryDiagram = lazy(() =>
  import('./TheoryDiagrams').then((m) => ({ default: m.TheoryDiagram }))
);

export function DemoSlideView({
  slide,
  editMode,
  onUpdateSlide,
}: {
  slide: DemoSlide;
  editMode: boolean;
  onUpdateSlide: (patch: Partial<DemoSlide>) => void;
}) {
  const [running, setRunning] = useState(false);
  const [liveResult, setLiveResult] = useState<PythonRunResult | null>(null);

  useEffect(() => {
    setLiveResult(null);
    setRunning(false);
  }, [slide.id]);

  const handleRunDemo = async () => {
    if (!slide.demoCode) return;
    setRunning(true);
    const res = await runPythonCode(slide.demoCode, {
      packages: slide.packages,
      seedFiles: slide.seedFiles,
    });
    setLiveResult(res);
    setRunning(false);
  };

  return (
    <div className="flex flex-col gap-7">
      <div>
        <p className="text-lg font-medium text-[#54575F]">Demo first</p>
        <EditableText
          as="h1"
          value={slide.title}
          editMode={editMode}
          onChange={(title) => onUpdateSlide({ title })}
          className="mt-1 text-[52px] md:text-[72px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#262626]"
        />
      </div>

      <EditableText
        value={slide.promptLine}
        editMode={editMode}
        multiline
        onChange={(promptLine) => onUpdateSlide({ promptLine })}
        className="max-w-4xl text-[28px] md:text-[32px] font-medium leading-[1.35] text-[#262626]"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        {(slide.demoCode !== undefined || editMode) && (
          <div
            className={`${
              slide.image || (editMode && slide.allowsMediaSlot) ? 'lg:col-span-7' : 'lg:col-span-12'
            } flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#33363E] bg-[#1E2024] shadow-[0_24px_56px_-16px_rgba(38,38,38,0.2)]`}
          >
            <div className="flex items-center justify-between border-b border-[#2F323A] bg-[#25282E] px-5 py-3">
              <span className="text-sm font-medium text-[#A5AAB5]">Live Demo</span>
              <button
                type="button"
                onClick={() => void handleRunDemo()}
                disabled={running}
                className="inline-flex items-center gap-2 rounded-full bg-[#F2541B] hover:bg-[#D94612] px-5 py-2 text-sm font-semibold text-[#EAEBEC] transition-colors cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>{running ? 'Running...' : 'Watch This Run'}</span>
              </button>
            </div>

            {editMode ? (
              <textarea
                value={slide.demoCode ?? ''}
                onKeyDown={(e) => e.stopPropagation()}
                onChange={(e) => onUpdateSlide({ demoCode: e.target.value })}
                rows={4}
                className="w-full resize-y bg-transparent p-5 font-mono text-[22px] leading-[1.55] text-[#F1F2F4] focus:outline-none"
              />
            ) : (
              <pre className="p-6 font-mono text-[22px] leading-[1.55] text-[#F1F2F4] overflow-x-auto">
                {slide.demoCode}
              </pre>
            )}

            {(running || liveResult) && (
              <div className="border-t border-[#2F323A] bg-[#17191C] px-6 py-4">
                <div className="mb-1 text-xs font-medium text-[#A4C639]">
                  {running ? 'Running Python...' : liveResult?.error ? 'Error' : 'Output'}
                </div>
                {!running && liveResult && (
                  <div className="flex flex-col gap-3">
                    {liveResult.stdout && (
                      <pre className="whitespace-pre-wrap font-mono text-[20px] text-[#EAEBEC]">
                        {liveResult.stdout}
                      </pre>
                    )}
                    {!liveResult.stdout && !liveResult.error && liveResult.plots.length === 0 && (
                      <p className="font-mono text-lg text-[#9EA3A8]">Done (no printed output).</p>
                    )}
                    {liveResult.error && (
                      <pre className="whitespace-pre-wrap font-mono text-base text-[#FCA5A5]">
                        {liveResult.error}
                      </pre>
                    )}
                    {liveResult.plots.map((b64, idx) => (
                      <img
                        key={idx}
                        src={`data:image/png;base64,${b64}`}
                        alt={`Demo chart ${idx + 1}`}
                        className="max-h-64 w-auto self-start rounded-[20px] border border-[#454954] bg-[#EAEBEC] p-1"
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {(slide.image || (editMode && slide.allowsMediaSlot)) && (
          <div className={`${slide.demoCode !== undefined ? 'lg:col-span-5' : 'lg:col-span-12'} flex flex-col justify-center`}>
            <MediaSlot
              image={slide.image}
              editMode={editMode}
              allowsEmptySlot={slide.allowsMediaSlot}
              size="hero"
              onChangeMedia={(image: ImageAsset | undefined) => onUpdateSlide({ image })}
            />
          </div>
        )}
      </div>

      <div className="pt-2">
        <span className="text-lg font-semibold text-[#F2541B]">Question for the room: </span>
        <EditableText
          as="span"
          value={slide.question}
          editMode={editMode}
          onChange={(question) => onUpdateSlide({ question })}
          className="text-[28px] font-semibold text-[#262626]"
        />
      </div>
    </div>
  );
}

export function ToolSlideView({
  slide,
  editMode,
  onUpdateSlide,
}: {
  slide: ToolSlide;
  editMode: boolean;
  onUpdateSlide: (patch: Partial<ToolSlide>) => void;
}) {
  const hasRightMedia = Boolean(slide.diagramId || slide.image || (editMode && slide.allowsMediaSlot));

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-lg font-medium text-[#54575F]">Tool of the day</p>
          <EditableText
            as="h1"
            value={slide.title}
            editMode={editMode}
            onChange={(title) => onUpdateSlide({ title })}
            className="mt-1 text-[52px] md:text-[72px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#262626]"
          />
        </div>
        {(slide.distroBadge || editMode) && (
          <div className="rounded-full border border-[#D1D3D6] bg-[#EFF0F2] px-4 py-1.5 text-sm font-semibold text-[#262626]">
            <EditableText
              value={slide.distroBadge ?? ''}
              editMode={editMode}
              onChange={(distroBadge) => onUpdateSlide({ distroBadge: distroBadge || undefined })}
              placeholder="Distro badge (e.g. ROS 2 Humble)"
              className="font-mono text-sm"
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div
          className={`${
            hasRightMedia ? 'lg:col-span-7' : 'lg:col-span-12'
          } apple-card p-8 md:p-10 flex flex-col gap-7`}
        >
          <EditableText
            value={slide.toolName}
            editMode={editMode}
            onChange={(toolName) => onUpdateSlide({ toolName })}
            className="font-mono text-[32px] md:text-[38px] font-semibold text-[#F2541B]"
          />

          <EditableText
            value={slide.whatItIs}
            editMode={editMode}
            multiline
            onChange={(whatItIs) => onUpdateSlide({ whatItIs })}
            className="text-[28px] md:text-[30px] font-medium leading-[1.35] text-[#262626]"
          />

          <div className="border-t border-[#D1D3D6] pt-6">
            <EditableText
              value={slide.whyUsed}
              editMode={editMode}
              multiline
              onChange={(whyUsed) => onUpdateSlide({ whyUsed })}
              className="text-[28px] md:text-[30px] font-medium leading-[1.35] text-[#54575F]"
            />
          </div>
        </div>

        {hasRightMedia && (
          <div className="lg:col-span-5">
            {slide.diagramId ? (
              <div className="flex flex-col items-center justify-center gap-2 rounded-[24px] border border-[#D1D3D6] bg-[#EFF0F2] p-6">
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
            ) : (
              <MediaSlot
                image={slide.image}
                editMode={editMode}
                allowsEmptySlot={slide.allowsMediaSlot}
                size="medium"
                onChangeMedia={(image) => onUpdateSlide({ image })}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function ChallengeSlideView({
  slide,
  level,
  revealStep,
  editMode,
  onUpdateSlide,
}: {
  slide: ChallengeSlide;
  level: TeachingLevel;
  revealStep: number;
  editMode: boolean;
  onUpdateSlide: (patch: Partial<ChallengeSlide>) => void;
}) {
  const [manualHint, setManualHint] = useState(false);
  const [manualSolution, setManualSolution] = useState(false);

  useEffect(() => {
    setManualHint(false);
    setManualSolution(false);
  }, [slide.id]);

  const showHint = editMode || manualHint || revealStep >= 1;
  const showSolution = editMode || manualSolution || revealStep >= 2;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-lg font-medium text-[#54575F]">Challenge for pairs</p>
        <EditableText
          as="h1"
          value={slide.title}
          editMode={editMode}
          onChange={(title) => onUpdateSlide({ title })}
          className="mt-1 text-[52px] md:text-[68px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className={`${slide.image || (editMode && slide.allowsMediaSlot) ? 'lg:col-span-7' : 'lg:col-span-12'} flex flex-col gap-6`}>
          <div className="apple-card p-7 md:p-8 flex flex-col gap-5">
            <EditableText
              value={slide.task}
              editMode={editMode}
              multiline
              onChange={(task) => onUpdateSlide({ task })}
              className="text-[28px] font-semibold leading-[1.35] text-[#262626]"
            />

            <EditableText
              value={slide.pairGoal}
              editMode={editMode}
              multiline
              onChange={(pairGoal) => onUpdateSlide({ pairGoal })}
              className="text-[24px] font-medium leading-[1.4] text-[#54575F]"
            />

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setManualHint((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full border border-[#D1D3D6] bg-[#E4E5E7] hover:bg-[#DCDDE0] px-5 py-2.5 text-base font-semibold text-[#262626] transition-colors cursor-pointer"
              >
                {showHint ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                <span>{showHint ? 'Hide Hint' : 'Reveal Hint'}</span>
              </button>

              <button
                type="button"
                onClick={() => setManualSolution((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full border border-[#D1D3D6] bg-[#E4E5E7] hover:bg-[#DCDDE0] px-5 py-2.5 text-base font-semibold text-[#262626] transition-colors cursor-pointer"
              >
                {showSolution ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                <span>{showSolution ? 'Hide Model Solution' : 'Reveal Model Solution'}</span>
              </button>
            </div>

            {showHint && (
              <div className="animate-slide-enter rounded-[20px] bg-[#E4E5E7] p-4">
                <span className="text-sm font-semibold text-[#F2541B]">Hint: </span>
                <EditableText
                  as="span"
                  value={slide.hint}
                  editMode={editMode}
                  onChange={(hint) => onUpdateSlide({ hint })}
                  className="font-mono text-xl text-[#262626]"
                />
              </div>
            )}

            {showSolution && (
              <div className="animate-slide-enter rounded-[20px] bg-[#1E2024] p-5 text-[#F1F2F4]">
                <div className="mb-2 text-xs font-semibold text-[#A4C639]">Model Solution</div>
                {editMode ? (
                  <textarea
                    value={slide.modelSolution}
                    onKeyDown={(e) => e.stopPropagation()}
                    onChange={(e) => onUpdateSlide({ modelSolution: e.target.value })}
                    rows={5}
                    className="w-full resize-y bg-transparent font-mono text-lg text-[#F1F2F4] focus:outline-none"
                  />
                ) : (
                  <pre className="whitespace-pre-wrap font-mono text-xl leading-relaxed">
                    {slide.modelSolution}
                  </pre>
                )}
              </div>
            )}
          </div>

          {slide.starterCode !== undefined && (
            <CodeCard
              slideId={slide.id}
              language={slide.starterLanguage ?? 'python'}
              workspaceMode={slide.workspaceMode}
              initialCode={slide.starterCode}
              stretchTip={slide.stretchTip}
              level={level}
              presetInputs={slide.presetInputs}
              packages={slide.packages}
              seedFiles={slide.seedFiles}
              editMode={editMode}
              onChangeCode={(starterCode) => onUpdateSlide({ starterCode })}
              onChangeStretchTip={(stretchTip) => onUpdateSlide({ stretchTip })}
              compact
            />
          )}

          {slide.starterCode === undefined && level === 'stretch' && slide.stretchTip && (
            <div className="px-2 text-[22px] font-medium text-[#54575F]">
              <span className="font-semibold text-[#6B8A14]">Stretch ★: </span>
              <span>{slide.stretchTip}</span>
            </div>
          )}
        </div>

        {(slide.image || (editMode && slide.allowsMediaSlot)) && (
          <div className="lg:col-span-5">
            <MediaSlot
              image={slide.image}
              editMode={editMode}
              allowsEmptySlot={slide.allowsMediaSlot}
              size="medium"
              onChangeMedia={(image) => onUpdateSlide({ image })}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export function ShipSlideView({
  slide,
  editMode,
  onUpdateSlide,
}: {
  slide: ShipSlide;
  editMode: boolean;
  onUpdateSlide: (patch: Partial<ShipSlide>) => void;
}) {
  const storageKey = `robopy-ship-${slide.id}`;
  const [checked, setChecked] = useState<boolean[]>([false, false, false, false]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 4) {
          setChecked(parsed.map(Boolean));
          return;
        }
      }
    } catch {
      // Ignore storage error
    }
    setChecked([false, false, false, false]);
  }, [storageKey]);

  const toggleItem = (idx: number) => {
    if (editMode) return;
    const next = checked.map((v, i) => (i === idx ? !v : v));
    setChecked(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const items: {
    key: keyof Pick<ShipSlide, 'commitMessage' | 'readmeLine' | 'recordingTip' | 'linkedinDraft'>;
    label: string;
    detail: string;
    mono: boolean;
  }[] = [
    { key: 'commitMessage', label: 'Git commit', detail: slide.commitMessage, mono: true },
    { key: 'readmeLine', label: 'README line', detail: slide.readmeLine, mono: false },
    { key: 'recordingTip', label: '15-second recording', detail: slide.recordingTip, mono: false },
    { key: 'linkedinDraft', label: 'LinkedIn draft', detail: slide.linkedinDraft, mono: false },
  ];

  const doneCount = checked.filter(Boolean).length;

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex-1 min-w-[260px]">
          <p className="text-lg font-medium text-[#54575F]">Ship it</p>
          <EditableText
            as="h1"
            value={slide.title}
            editMode={editMode}
            onChange={(title) => onUpdateSlide({ title })}
            className="mt-1 text-[52px] md:text-[68px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
          />
        </div>
        <span className="text-xl font-semibold text-[#262626] tabular-nums">
          {doneCount} / 4 done
        </span>
      </div>

      <div className="apple-card flex flex-col divide-y divide-[#D1D3D6] overflow-hidden">
        {items.map((item, idx) => {
          const isDone = checked[idx];
          return (
            <div
              key={item.label}
              onClick={() => toggleItem(idx)}
              className={`flex items-start gap-5 p-6 md:p-7 transition-colors ${
                editMode ? '' : 'cursor-pointer hover:bg-[#E4E5E7]/60'
              }`}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleItem(idx);
                }}
                aria-label={`Mark ${item.label} complete`}
                className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-colors cursor-pointer ${
                  isDone
                    ? 'border-[#A4C639] bg-[#A4C639] text-[#262626]'
                    : 'border-[#9EA3A8] bg-transparent'
                }`}
              >
                {isDone && <Check className="h-5 w-5 stroke-[3]" />}
              </button>

              <div className="flex-1 min-w-0 flex flex-col gap-1">
                <span className={`text-xl font-semibold ${isDone ? 'line-through text-[#54575F]' : 'text-[#262626]'}`}>
                  {item.label}
                </span>
                <EditableText
                  value={item.detail}
                  editMode={editMode}
                  multiline
                  onChange={(val) => onUpdateSlide({ [item.key]: val })}
                  className={`${
                    item.mono ? 'font-mono text-xl' : 'text-[24px]'
                  } leading-[1.4] text-[#262626]`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ExitTicketSlideView({
  slide,
  revealStep,
  editMode,
  onAdvanceReveal,
  onUpdateSlide,
}: {
  slide: ExitTicketSlide;
  revealStep: number;
  editMode: boolean;
  onAdvanceReveal: () => void;
  onUpdateSlide: (patch: Partial<ExitTicketSlide>) => void;
}) {
  const [manualOpen, setManualOpen] = useState(false);
  useEffect(() => setManualOpen(false), [slide.id]);

  const showAnswer = editMode || manualOpen || revealStep >= 1;

  return (
    <div className="flex flex-col gap-7">
      <div>
        <p className="text-lg font-medium text-[#54575F]">Exit ticket</p>
        <EditableText
          as="h1"
          value={slide.title}
          editMode={editMode}
          onChange={(title) => onUpdateSlide({ title })}
          className="mt-1 text-[52px] md:text-[72px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#262626]"
        />
      </div>

      <div
        onClick={() => {
          if (!editMode && !showAnswer) onAdvanceReveal();
        }}
        className={`apple-card p-9 md:p-12 flex flex-col gap-8 ${
          !editMode && !showAnswer ? 'cursor-pointer' : ''
        }`}
      >
        <EditableText
          value={slide.question}
          editMode={editMode}
          multiline
          onChange={(question) => onUpdateSlide({ question })}
          className="text-[32px] md:text-[40px] font-semibold leading-[1.25] text-[#262626]"
        />

        {!editMode && (
          <div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setManualOpen((v) => !v);
              }}
              className="rounded-full bg-[#262626] hover:bg-[#1C1C1E] px-6 py-3 text-base font-semibold text-[#EAEBEC] transition-colors cursor-pointer"
            >
              {showAnswer ? 'Hide Answer' : 'Reveal Answer'}
            </button>
          </div>
        )}

        {showAnswer && (
          <div className="animate-slide-enter border-t border-[#D1D3D6] pt-7">
            <span className="text-base font-semibold text-[#A4C639]">Answer</span>
            <EditableText
              value={slide.answer}
              editMode={editMode}
              multiline
              onChange={(answer) => onUpdateSlide({ answer })}
              className="mt-2 text-[28px] md:text-[32px] font-medium leading-[1.35] text-[#262626]"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export function NoteSlideView({
  slide,
  editMode,
  onUpdateSlide,
}: {
  slide: NoteSlide;
  editMode: boolean;
  onUpdateSlide: (patch: Partial<NoteSlide>) => void;
}) {
  const updateLine = (idx: number, val: string) => {
    const next = slide.lines.map((ln, i) => (i === idx ? val : ln));
    onUpdateSlide({ lines: next });
  };

  return (
    <div className="flex flex-col gap-7">
      <div>
        <p className="text-lg font-medium text-[#54575F]">{slide.category}</p>
        <EditableText
          as="h1"
          value={slide.title}
          editMode={editMode}
          onChange={(title) => onUpdateSlide({ title })}
          className="mt-1 text-[52px] md:text-[72px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#262626]"
        />
      </div>

      <div className="apple-card p-9 md:p-12 flex flex-col gap-6">
        {slide.lines.slice(0, 3).map((line, idx) => (
          <div key={idx} className="flex items-start gap-4">
            <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#F2541B]" aria-hidden="true" />
            <div className="flex-1">
              <EditableText
                value={line}
                editMode={editMode}
                multiline
                onChange={(val) => updateLine(idx, val)}
                className="text-[28px] md:text-[32px] font-medium leading-[1.35] text-[#262626]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TeachbackSlideView({
  slide,
  editMode,
  onUpdateSlide,
}: {
  slide: TeachbackSlide;
  editMode: boolean;
  onUpdateSlide: (patch: Partial<TeachbackSlide>) => void;
}) {
  const initialSec = slide.durationMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(initialSec);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-lg font-medium text-[#54575F]">{slide.subtitle}</p>
          <EditableText
            as="h1"
            value={slide.title}
            editMode={editMode}
            onChange={(title) => onUpdateSlide({ title })}
            className="mt-1 text-[52px] md:text-[68px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
          />
        </div>

        <div className="flex items-center gap-3 rounded-full border border-[#D1D3D6] bg-[#EFF0F2] px-5 py-2.5">
          <span className="font-mono text-3xl font-semibold text-[#262626] tabular-nums">
            {formatted}
          </span>
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="rounded-full bg-[#F2541B] hover:bg-[#D94612] px-5 py-2 text-sm font-semibold text-[#EAEBEC] cursor-pointer"
          >
            {running ? 'Pause' : 'Start 5m'}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(initialSec);
            }}
            aria-label="Reset stage timer"
            className="rounded-full p-2 text-[#54575F] hover:bg-[#E4E5E7] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        <div className="lg:col-span-7 apple-card p-8">
          <h2 className="text-2xl font-semibold text-[#262626] mb-5">5-Minute Talk</h2>
          <ol className="flex flex-col gap-4">
            {slide.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-4 text-[24px] leading-snug text-[#262626]">
                <span className="font-mono font-semibold text-[#F2541B] tabular-nums">
                  0{i + 1}
                </span>
                <div className="flex-1">
                  <EditableText
                    value={step}
                    editMode={editMode}
                    multiline
                    onChange={(val) =>
                      onUpdateSlide({
                        steps: slide.steps.map((s, idx) => (idx === i ? val : s)),
                      })
                    }
                    className="text-[24px] leading-snug"
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-5 apple-card p-8">
          <h2 className="text-2xl font-semibold text-[#262626] mb-5">Rubric</h2>
          <ul className="flex flex-col gap-4">
            {slide.rubric.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-[24px] leading-snug text-[#262626]">
                <Check className="mt-1.5 h-5 w-5 shrink-0 text-[#A4C639] stroke-[3]" />
                <div className="flex-1">
                  <EditableText
                    value={item}
                    editMode={editMode}
                    multiline
                    onChange={(val) =>
                      onUpdateSlide({
                        rubric: slide.rubric.map((r, idx) => (idx === i ? val : r)),
                      })
                    }
                    className="text-[24px] leading-snug"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ExamSlideView({
  slide,
  editMode,
  onUpdateSlide,
}: {
  slide: ExamSlide;
  editMode: boolean;
  onUpdateSlide: (patch: Partial<ExamSlide>) => void;
}) {
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const safeIndex = Math.min(qIndex, Math.max(slide.questions.length - 1, 0));
  const q = slide.questions[safeIndex];
  const selected = q ? answers[q.id] : undefined;
  const hasAnswered = selected !== undefined;

  const totalAnswered = Object.keys(answers).length;
  const totalCorrect = slide.questions.filter(
    (item) => answers[item.id] === item.correctIndex
  ).length;

  if (!q) return null;

  const updateCurrentQuestion = (patch: Partial<typeof q>) => {
    onUpdateSlide({
      questions: slide.questions.map((item, idx) =>
        idx === safeIndex ? { ...item, ...patch } : item
      ),
    });
  };

  const addQuestion = () => {
    const next = [
      ...slide.questions,
      {
        id: `q-${Date.now()}`,
        moduleTag: 'M1',
        question: 'New quiz question?',
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        correctIndex: 0,
        explanation: 'Plain-English explanation.',
      },
    ];
    onUpdateSlide({ questions: next });
    setQIndex(next.length - 1);
  };

  const deleteCurrentQuestion = () => {
    if (slide.questions.length <= 1) return;
    const next = slide.questions.filter((_, idx) => idx !== safeIndex);
    onUpdateSlide({ questions: next });
    setQIndex(Math.max(0, safeIndex - 1));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-lg font-medium text-[#54575F]">
            Question {safeIndex + 1} of {slide.questions.length} · {q.moduleTag}
          </p>
          <EditableText
            as="h1"
            value={slide.title}
            editMode={editMode}
            onChange={(title) => onUpdateSlide({ title })}
            className="mt-1 text-[48px] md:text-[60px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
          />
        </div>

        <div className="flex items-center gap-3 text-lg font-semibold text-[#262626] tabular-nums">
          <span>
            Score: {totalCorrect} / {totalAnswered}
          </span>
          {editMode ? (
            <>
              <button
                type="button"
                onClick={addQuestion}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#262626] px-4 py-2 text-sm text-[#EAEBEC] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add</span>
              </button>
              {slide.questions.length > 1 && (
                <button
                  type="button"
                  onClick={deleteCurrentQuestion}
                  aria-label="Delete question"
                  className="rounded-full bg-[#FEE2E2] p-2 text-[#B91C1C] cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setQIndex(0);
              }}
              className="rounded-full border border-[#D1D3D6] bg-[#EFF0F2] px-4 py-2 text-sm font-medium cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Question Number Pills */}
      <div className="flex flex-wrap gap-2">
        {slide.questions.map((item, idx) => {
          const ans = answers[item.id];
          const isCurrent = idx === safeIndex;
          const isRight = ans !== undefined && ans === item.correctIndex;
          const isWrong = ans !== undefined && ans !== item.correctIndex;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setQIndex(idx)}
              className={`h-10 min-w-[44px] rounded-full border px-3 font-mono text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                isCurrent
                  ? 'border-[#F2541B] bg-[#F2541B] text-[#EAEBEC]'
                  : isRight
                    ? 'border-[#A4C639] bg-[#A4C639]/30 text-[#262626]'
                    : isWrong
                      ? 'border-[#B91C1C] bg-[#FEE2E2] text-[#7F1D1D]'
                      : 'border-[#D1D3D6] bg-[#EFF0F2] text-[#262626] hover:border-[#262626]'
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <div className="apple-card p-8 md:p-10 flex flex-col gap-6">
        <EditableText
          value={q.question}
          editMode={editMode}
          multiline
          onChange={(question) => updateCurrentQuestion({ question })}
          className="text-[28px] md:text-[32px] font-semibold leading-[1.3] text-[#262626]"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {q.options.map((opt, idx) => {
            const isPicked = selected === idx;
            const isCorrectOpt = idx === q.correctIndex;

            let style = 'border-[#D1D3D6] bg-[#E4E5E7]/70 text-[#262626] hover:border-[#262626]';
            if (editMode && isCorrectOpt) {
              style = 'border-[#A4C639] bg-[#A4C639]/20 text-[#262626]';
            } else if (!editMode && hasAnswered) {
              if (isCorrectOpt) {
                style = 'border-[#A4C639] bg-[#A4C639]/25 text-[#262626]';
              } else if (isPicked) {
                style = 'border-[#B91C1C] bg-[#FEE2E2] text-[#7F1D1D]';
              } else {
                style = 'border-[#D1D3D6] bg-[#E4E5E7]/40 text-[#54575F] opacity-65';
              }
            }

            return (
              <div
                key={idx}
                onClick={() => {
                  if (!editMode) setAnswers((prev) => ({ ...prev, [q.id]: idx }));
                }}
                className={`flex items-center gap-3 rounded-[22px] border-2 px-5 py-4 text-[24px] font-medium transition-colors ${
                  editMode ? '' : 'cursor-pointer'
                } ${style}`}
              >
                {editMode ? (
                  <button
                    type="button"
                    onClick={() => updateCurrentQuestion({ correctIndex: idx })}
                    title="Mark as correct answer"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold cursor-pointer ${
                      isCorrectOpt
                        ? 'bg-[#A4C639] text-[#262626]'
                        : 'bg-[#D1D3D6] text-[#262626]'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </button>
                ) : (
                  <span className="font-mono text-lg font-semibold">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                )}
                <div className="flex-1">
                  <EditableText
                    value={opt}
                    editMode={editMode}
                    onChange={(val) =>
                      updateCurrentQuestion({
                        options: q.options.map((o, oIdx) => (oIdx === idx ? val : o)),
                      })
                    }
                    className="text-[24px] font-medium"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {(hasAnswered || editMode) && (
          <div className="animate-slide-enter border-t border-[#D1D3D6] pt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex-1">
              <span className="text-lg font-semibold text-[#F2541B]">
                {editMode ? 'Explanation: ' : selected === q.correctIndex ? 'Correct: ' : 'Explanation: '}
              </span>
              <EditableText
                as="span"
                value={q.explanation}
                editMode={editMode}
                onChange={(explanation) => updateCurrentQuestion({ explanation })}
                className="text-[24px] font-medium text-[#262626]"
              />
            </div>

            {!editMode && safeIndex < slide.questions.length - 1 && (
              <button
                type="button"
                onClick={() => setQIndex((i) => i + 1)}
                className="rounded-full bg-[#262626] hover:bg-[#1C1C1E] px-6 py-2.5 text-base font-semibold text-[#EAEBEC] transition-colors cursor-pointer"
              >
                Next Question
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
