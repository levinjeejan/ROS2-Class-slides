import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { ClassBlock } from '../types/course';

interface GlobalTimerPillProps {
  activeBlock: ClassBlock;
  secondsLeft: number;
  running: boolean;
  lengthMinutes: number;
  visible: boolean;
  onToggleRun: () => void;
  onReset: () => void;
  onChangeLengthMinutes: (mins: number) => void;
}

function formatBlockLabel(block: ClassBlock): string {
  switch (block) {
    case 'mindmap':
      return 'Mind-Map';
    case 'demo':
      return 'Demo first';
    case 'tool':
      return 'Tool of the day';
    case 'build':
      return 'Build-along';
    case 'theory':
      return 'Theory';
    case 'challenge':
      return 'Challenge';
    case 'ship':
      return 'Ship it';
    case 'exit':
      return 'Exit ticket';
    case 'note':
      return 'AI & Homework';
    case 'capstone':
      return 'Capstone';
  }
}

function formatHHMMSS(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function GlobalTimerPill({
  activeBlock,
  secondsLeft,
  running,
  lengthMinutes,
  visible,
  onToggleRun,
  onReset,
  onChangeLengthMinutes,
}: GlobalTimerPillProps) {
  const [open, setOpen] = useState(false);
  const [draftMins, setDraftMins] = useState(String(lengthMinutes));
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDraftMins(String(lengthMinutes));
  }, [lengthMinutes]);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [open]);

  const isLastFiveMinutes = secondsLeft <= 300;
  const blockLabel = formatBlockLabel(activeBlock);

  const applyLength = () => {
    const parsed = parseInt(draftMins, 10);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 300) {
      onChangeLengthMinutes(parsed);
    } else {
      setDraftMins(String(lengthMinutes));
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative z-40 transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Global class timer"
        className={`frosted-chrome inline-flex items-center gap-3 rounded-full border px-4 py-1.5 text-sm font-medium shadow-[0_6px_20px_-6px_rgba(38,38,38,0.12)] transition-colors cursor-pointer ${
          isLastFiveMinutes
            ? 'border-[#F2541B] text-[#F2541B]'
            : 'border-[#D1D3D6] text-[#262626] hover:border-[#9EA3A8]'
        }`}
      >
        <span className="text-[#54575F]">{blockLabel}</span>
        <span aria-hidden="true" className="text-[#9EA3A8]">
          ·
        </span>
        <span className="font-mono font-semibold tabular-nums">
          {formatHHMMSS(secondsLeft)}
        </span>
      </button>

      {open && (
        <div
          className="frosted-chrome absolute left-1/2 top-full mt-2.5 w-72 -translate-x-1/2 rounded-[24px] border border-[#D1D3D6] p-5 shadow-[0_24px_48px_-12px_rgba(38,38,38,0.18)]"
          role="dialog"
          aria-label="Class timer controls"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-[#54575F]">Class Timer</span>
            <span
              className={`font-mono text-xl font-semibold tabular-nums ${
                isLastFiveMinutes ? 'text-[#F2541B]' : 'text-[#262626]'
              }`}
            >
              {formatHHMMSS(secondsLeft)}
            </span>
          </div>

          <div className="mb-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onToggleRun();
                setOpen(false);
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#F2541B] hover:bg-[#D94612] px-4 py-2.5 text-sm font-semibold text-[#EAEBEC] transition-colors cursor-pointer"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
              <span>{running ? 'Pause' : 'Start'}</span>
            </button>

            <button
              type="button"
              onClick={onReset}
              aria-label="Reset class timer"
              className="inline-flex items-center justify-center rounded-full border border-[#D1D3D6] bg-[#EFF0F2] hover:bg-[#E4E5E7] p-2.5 text-[#262626] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-[#D1D3D6] pt-3.5">
            <label htmlFor="timer-length-input" className="text-sm font-medium text-[#54575F]">
              Set length (min)
            </label>
            <input
              id="timer-length-input"
              type="number"
              min={1}
              max={300}
              value={draftMins}
              onKeyDown={(e) => {
                e.stopPropagation();
                if (e.key === 'Enter') applyLength();
              }}
              onChange={(e) => setDraftMins(e.target.value)}
              onBlur={applyLength}
              className="w-20 rounded-full border border-[#D1D3D6] bg-[#EFF0F2] px-3 py-1.5 text-center font-mono text-sm font-semibold text-[#262626]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
