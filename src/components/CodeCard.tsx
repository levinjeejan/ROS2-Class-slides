import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Play, RotateCcw } from 'lucide-react';
import { CodeLanguage, TeachingLevel } from '../types/course';
import { PythonRunResult, runPythonCode } from '../utils/pyodideRunner';
import { EditableText } from './EditableText';

interface CodeCardProps {
  slideId: string;
  language?: CodeLanguage;
  workspaceMode?: 'ros2';
  initialCode: string;
  tryThis?: string;
  stretchTip?: string;
  level?: TeachingLevel;
  expectedOutput?: string;
  presetInputs?: string[];
  packages?: ('numpy' | 'pandas' | 'matplotlib')[];
  seedFiles?: Record<string, string>;
  editMode?: boolean;
  onChangeCode?: (nextCode: string) => void;
  onChangeTryThis?: (nextTryThis: string) => void;
  onChangeStretchTip?: (nextStretchTip: string) => void;
  onChangeExpectedOutput?: (nextExpected: string) => void;
  onChangeLanguage?: (nextLang: CodeLanguage) => void;
  compact?: boolean;
}

const PY_KEYWORDS = new Set([
  'def',
  'class',
  'import',
  'from',
  'as',
  'if',
  'elif',
  'else',
  'for',
  'while',
  'in',
  'return',
  'yield',
  'try',
  'except',
  'finally',
  'raise',
  'with',
  'pass',
  'break',
  'continue',
  'assert',
  'lambda',
  'and',
  'or',
  'not',
  'True',
  'False',
  'None',
]);

function highlightPythonLine(line: string) {
  const commentIdx = (() => {
    let inSingle = false;
    let inDouble = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === "'" && !inDouble && line[i - 1] !== '\\') inSingle = !inSingle;
      else if (ch === '"' && !inSingle && line[i - 1] !== '\\') inDouble = !inDouble;
      else if (ch === '#' && !inSingle && !inDouble) return i;
    }
    return -1;
  })();

  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const tokenRegex = /("[^"\\]*(?:\\.[^"\\]*)*"|'[^'\\]*(?:\\.[^'\\]*)*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(codePart)) !== null) {
    if (match.index > lastIndex) {
      parts.push(codePart.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('"') || token.startsWith("'")) {
      parts.push(
        <span key={match.index} className="text-[#A4C639]">
          {token}
        </span>
      );
    } else if (/^\d/.test(token)) {
      parts.push(
        <span key={match.index} className="text-[#93C5FD]">
          {token}
        </span>
      );
    } else if (PY_KEYWORDS.has(token)) {
      parts.push(
        <span key={match.index} className="text-[#FF8A5B] font-medium">
          {token}
        </span>
      );
    } else {
      parts.push(token);
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < codePart.length) {
    parts.push(codePart.slice(lastIndex));
  }

  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>{p}</Fragment>
      ))}
      {commentPart && <span className="text-[#8B949E] italic">{commentPart}</span>}
    </>
  );
}

export function CodeCard({
  slideId,
  language = 'python',
  workspaceMode,
  initialCode,
  tryThis,
  stretchTip,
  level = 'core',
  expectedOutput,
  presetInputs,
  packages,
  seedFiles,
  editMode = false,
  onChangeCode,
  onChangeTryThis,
  onChangeStretchTip,
  onChangeExpectedOutput,
  onChangeLanguage,
  compact = false,
}: CodeCardProps) {
  const [code, setCode] = useState(initialCode);
  const [inputs, setInputs] = useState<string[]>(presetInputs ?? ['10', '5']);
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<PythonRunResult | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setCode(initialCode);
    setInputs(presetInputs ?? ['10', '5']);
    setResult(null);
    setCopied(false);
  }, [slideId, initialCode, presetInputs]);

  const lines = useMemo(() => code.split('\n'), [code]);
  const isRosCode = workspaceMode === 'ros2';
  const isRunnable = language === 'python' && !isRosCode;
  const usesInput = isRunnable && /\binput\s*\(/.test(code);
  const inputPromptCount = useMemo(() => {
    const matches = code.match(/\binput\s*\(/g);
    return matches ? Math.max(matches.length, inputs.length) : 0;
  }, [code, inputs.length]);

  const handleCodeChange = (next: string) => {
    setCode(next);
    if (editMode && onChangeCode) {
      onChangeCode(next);
    }
  };

  const handleRun = async () => {
    if (!isRunnable) return;
    setRunning(true);
    const res = await runPythonCode(code, {
      inputs,
      packages,
      seedFiles,
    });
    setResult(res);
    setRunning(false);
  };

  const handleReset = () => {
    setCode(initialCode);
    setInputs(presetInputs ?? ['10', '5']);
    setResult(null);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    e.stopPropagation();

    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const next = code.substring(0, start) + '    ' + code.substring(end);
      handleCodeChange(next);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + 4;
          textareaRef.current.selectionEnd = start + 4;
        }
      });
    } else if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && isRunnable) {
      e.preventDefault();
      void handleRun();
    }
  };

  const rowHeightPx = compact ? 34 : 36;
  const editorHeightPx = Math.max(lines.length, 4) * rowHeightPx + 32;

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-[24px] border border-[#33363E] bg-[#1E2024] shadow-[0_24px_56px_-16px_rgba(38,38,38,0.22)]">
        {/* Top Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2F323A] bg-[#25282E] px-5 py-3">
          <div className="flex items-center gap-3 text-sm font-medium text-[#A5AAB5]">
            {editMode && onChangeLanguage ? (
              <select
                value={language}
                onChange={(e) => onChangeLanguage(e.target.value as CodeLanguage)}
                onKeyDown={(e) => e.stopPropagation()}
                aria-label="Code language"
                className="rounded-full border border-[#454954] bg-[#1E2024] px-3 py-1 text-sm text-[#EAEBEC]"
              >
                <option value="python">{isRosCode ? 'Python (rclpy · ROS 2)' : 'Python (Runnable)'}</option>
                <option value="cpp">C++ / rclcpp (Display only)</option>
                <option value="xml">XML / URDF / XACRO</option>
                <option value="yaml">YAML Config</option>
                <option value="cmake">CMakeLists.txt</option>
                <option value="bash">Bash</option>
                <option value="powershell">PowerShell</option>
              </select>
            ) : (
              <span>
                {isRunnable
                  ? 'Python 3'
                  : isRosCode
                    ? `${language.toUpperCase()} · Run this in your ROS 2 workspace`
                    : `${language.toUpperCase()} · Not runnable here`}
              </span>
            )}

            {packages && packages.length > 0 && isRunnable && (
              <>
                <span aria-hidden="true">·</span>
                <span>{packages.join(', ')}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {isRunnable ? (
              <>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 rounded-full border border-[#454954] bg-[#2E3138] hover:bg-[#3A3E47] px-4 py-2 text-sm font-medium text-[#EAEBEC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Reset</span>
                </button>

                <button
                  type="button"
                  onClick={() => void handleRun()}
                  disabled={running}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F2541B] hover:bg-[#D94612] disabled:opacity-60 px-6 py-2 text-base font-semibold text-[#EAEBEC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>{running ? 'Running...' : 'Run'}</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="inline-flex items-center gap-2 rounded-full border border-[#454954] bg-[#2E3138] hover:bg-[#3A3E47] px-5 py-2 text-sm font-semibold text-[#EAEBEC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#A4C639]" />
                    <span className="text-[#A4C639]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Code Area with Line Numbers + Lightweight Syntax Highlight Layer */}
        <div className="relative flex overflow-x-auto bg-[#1E2024]">
          <div
            aria-hidden="true"
            className="select-none border-r border-[#2C2F37] bg-[#191B1E] px-4 py-4 text-right font-mono text-[22px] text-[#666B75] tabular-nums"
            style={{ lineHeight: `${rowHeightPx}px` }}
          >
            {lines.map((_, idx) => (
              <div key={idx} style={{ height: `${rowHeightPx}px` }}>
                {idx + 1}
              </div>
            ))}
          </div>

          <div className="relative flex-1 min-w-0">
            <pre
              aria-hidden="true"
              className="pointer-events-none px-5 py-4 font-mono text-[22px] text-[#F1F2F4] whitespace-pre"
              style={{
                minHeight: `${editorHeightPx}px`,
                lineHeight: `${rowHeightPx}px`,
                tabSize: 4,
              }}
            >
              {lines.map((ln, idx) => (
                <div key={idx} style={{ height: `${rowHeightPx}px` }}>
                  {language === 'python' ? highlightPythonLine(ln) : ln || ' '}
                </div>
              ))}
            </pre>

            <textarea
              ref={textareaRef}
              value={code}
              readOnly={!isRunnable && !editMode}
              onChange={(e) => handleCodeChange(e.target.value)}
              onKeyDown={handleKeyDown}
              wrap="off"
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              aria-label="Editable Python code editor"
              className="absolute inset-0 h-full w-full resize-none bg-transparent px-5 py-4 font-mono text-[22px] text-transparent caret-[#F2541B] selection:bg-[#F2541B]/25 focus:outline-none whitespace-pre"
              style={{
                lineHeight: `${rowHeightPx}px`,
                tabSize: 4,
              }}
            />
          </div>
        </div>

        {/* In-page input() values (never browser prompt) */}
        {usesInput && (
          <div className="flex flex-wrap items-center gap-3 border-t border-[#2F323A] bg-[#24272D] px-5 py-3">
            <span className="text-sm font-medium text-[#C2C5CC]">
              Input values:
            </span>
            {Array.from({ length: inputPromptCount }).map((_, idx) => (
              <label key={idx} className="inline-flex items-center gap-2 text-sm text-[#9EA3A8]">
                <span>#{idx + 1}</span>
                <input
                  type="text"
                  value={inputs[idx] ?? ''}
                  onKeyDown={(e) => e.stopPropagation()}
                  onChange={(e) => {
                    const copy = [...inputs];
                    copy[idx] = e.target.value;
                    setInputs(copy);
                  }}
                  className="w-24 rounded-full border border-[#454954] bg-[#191B1E] px-3.5 py-1 font-mono text-base text-[#EAEBEC] focus:border-[#F2541B] focus:outline-none"
                />
              </label>
            ))}
          </div>
        )}

        {/* Output Panel */}
        {(running || result) && (
          <div className="border-t border-[#2F323A] bg-[#17191C] px-6 py-4">
            <div className="mb-2 flex items-center justify-between text-sm font-medium">
              <span className={result && !result.error && !running ? 'text-[#A4C639]' : 'text-[#9EA3A8]'}>
                {running ? 'Running Python...' : result?.error ? 'Error' : 'Output'}
              </span>
            </div>

            {!running && result && (
              <div className="flex flex-col gap-3">
                {result.stdout && (
                  <pre className="whitespace-pre-wrap font-mono text-[20px] leading-relaxed text-[#EAEBEC]">
                    {result.stdout}
                  </pre>
                )}

                {!result.stdout && !result.error && result.plots.length === 0 && (
                  <p className="font-mono text-lg text-[#9EA3A8]">
                    Done (no printed output).
                  </p>
                )}

                {result.error && (
                  <pre className="whitespace-pre-wrap rounded-[16px] bg-[#3B1818] p-4 font-mono text-base text-[#FECACA]">
                    {result.error}
                  </pre>
                )}

                {result.plots.length > 0 && (
                  <div className="flex flex-col gap-3 pt-1">
                    {result.plots.map((b64, idx) => (
                      <img
                        key={idx}
                        src={`data:image/png;base64,${b64}`}
                        alt={`Matplotlib output plot ${idx + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="max-h-[380px] w-auto self-start rounded-[20px] border border-[#454954] bg-[#EAEBEC] p-1"
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Try This Prompt */}
      {(tryThis !== undefined || editMode) && (
        <div className="flex flex-wrap items-baseline gap-2.5 px-2 text-[26px] md:text-[28px] leading-snug text-[#262626]">
          <span className="font-semibold text-[#F2541B]">Try this:</span>
          {editMode && onChangeTryThis ? (
            <div className="flex-1 min-w-[260px]">
              <EditableText
                value={tryThis ?? ''}
                onChange={onChangeTryThis}
                editMode={editMode}
                placeholder="Add a Try this instruction..."
                className="text-[24px] font-medium"
              />
            </div>
          ) : (
            <span className="font-medium">{tryThis}</span>
          )}
        </div>
      )}

      {/* Stretch ★ Prompt (only shown in Stretch level or Edit mode) */}
      {((level === 'stretch' && stretchTip) || (editMode && onChangeStretchTip)) && (
        <div className="flex flex-wrap items-baseline gap-2.5 px-2 text-[22px] md:text-[24px] leading-snug text-[#262626]">
          <span className="font-semibold text-[#6B8A14]">Stretch ★:</span>
          {editMode && onChangeStretchTip ? (
            <div className="flex-1 min-w-[260px]">
              <EditableText
                value={stretchTip ?? ''}
                onChange={onChangeStretchTip}
                editMode={editMode}
                placeholder="Optional Stretch ★ challenge..."
                className="text-[22px] font-medium"
              />
            </div>
          ) : (
            <span className="font-medium text-[#54575F]">{stretchTip}</span>
          )}
        </div>
      )}

      {/* Expected output field (Edit mode only) */}
      {editMode && onChangeExpectedOutput && (
        <div className="px-2">
          <label className="flex flex-col gap-1 text-sm font-medium text-[#54575F]">
            <span>Expected output (instructor reference)</span>
            <EditableText
              value={expectedOutput ?? ''}
              onChange={onChangeExpectedOutput}
              editMode={true}
              multiline
              placeholder="Expected output..."
              className="font-mono text-base"
            />
          </label>
        </div>
      )}
    </div>
  );
}
