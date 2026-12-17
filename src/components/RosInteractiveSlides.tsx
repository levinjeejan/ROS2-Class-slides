import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  Play,
  Plus,
  RotateCcw,
  ShieldAlert,
  StepForward,
  Trash2,
} from 'lucide-react';
import {
  FusionStepSlide,
  ImageAsset,
  LabSafetySlide,
  MessageFlowSlide,
  NodeGraphSlide,
  TerminalReplaySlide,
  TurtleSimSlide,
  UrdfTfSlide,
} from '../types/course';
import { EditableText } from './EditableText';
import { MediaSlot } from './MediaSlot';

// ─────────────────────────────────────────────────────────────────────────────
// 1. TERMINAL REPLAY CARD
// ─────────────────────────────────────────────────────────────────────────────
export function TerminalReplayView({
  slide,
  revealStep,
  editMode,
  onAdvanceReveal,
  onResetReveal,
  onUpdateSlide,
}: {
  slide: TerminalReplaySlide;
  revealStep: number;
  editMode: boolean;
  onAdvanceReveal: () => void;
  onResetReveal: () => void;
  onUpdateSlide: (patch: Partial<TerminalReplaySlide>) => void;
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const shownCount = editMode
    ? slide.steps.length
    : Math.min(Math.max(revealStep, 1), slide.steps.length);

  const copyCommand = async (id: string, cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const updateStep = (
    idx: number,
    patch: Partial<TerminalReplaySlide['steps'][number]>
  ) => {
    onUpdateSlide({
      steps: slide.steps.map((st, i) => (i === idx ? { ...st, ...patch } : st)),
    });
  };

  const addStep = () => {
    onUpdateSlide({
      steps: [
        ...slide.steps,
        {
          id: `ts-${Date.now()}`,
          command: 'ros2 topic list',
          output: '/parameter_events\n/rosout',
          plainMeaning: 'Say what this does in one short sentence.',
        },
      ],
    });
  };

  const removeStep = (idx: number) => {
    if (slide.steps.length <= 1) return;
    onUpdateSlide({ steps: slide.steps.filter((_, i) => i !== idx) });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-lg font-medium text-[#54575F]">
            <span>Terminal replay</span>
            {slide.isDraft && (
              <span className="rounded-full border border-[#D1D3D6] bg-[#EFF0F2] px-2.5 py-0.5 text-xs font-semibold text-[#54575F]">
                Draft
              </span>
            )}
          </div>
          <EditableText
            as="h1"
            value={slide.title}
            editMode={editMode}
            onChange={(title) => onUpdateSlide({ title })}
            className="mt-1 text-[48px] md:text-[64px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
          />
        </div>

        {!editMode && (
          <div className="flex items-center gap-2.5">
            <span className="text-sm font-medium text-[#54575F] tabular-nums">
              Step {shownCount} / {slide.steps.length}
            </span>
            {shownCount > 1 && (
              <button
                type="button"
                onClick={onResetReveal}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D1D3D6] bg-[#EFF0F2] px-4 py-2 text-sm font-semibold text-[#262626] hover:bg-[#DCDDDF] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay</span>
              </button>
            )}
            {shownCount < slide.steps.length && (
              <button
                type="button"
                onClick={onAdvanceReveal}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F2541B] hover:bg-[#D94612] px-5 py-2 text-sm font-semibold text-[#EAEBEC] cursor-pointer"
              >
                <StepForward className="h-4 w-4" />
                <span>Next Command</span>
              </button>
            )}
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-[24px] border border-[#33363E] bg-[#1E2024] shadow-[0_24px_56px_-16px_rgba(38,38,38,0.22)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2F323A] bg-[#25282E] px-5 py-3">
          <span className="font-mono text-sm font-medium text-[#A5AAB5]">
            ubuntu@ros2-humble:~/ros2_ws$
          </span>
          <span className="text-xs font-medium text-[#9EA3A8]">
            {slide.note || 'Prepared output. Verify on the lab machine.'}
          </span>
        </div>

        <div className="flex flex-col divide-y divide-[#2C2F37] p-5 gap-5">
          {slide.steps.slice(0, shownCount).map((step, idx) => (
            <div
              key={step.id}
              className={`flex flex-col gap-3 ${idx > 0 ? 'pt-5' : ''} animate-slide-enter`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-1 items-start gap-2.5 min-w-0">
                  <span className="font-mono text-[20px] font-bold text-[#F2541B] select-none">
                    $
                  </span>
                  {editMode ? (
                    <textarea
                      value={step.command}
                      onKeyDown={(e) => e.stopPropagation()}
                      onChange={(e) => updateStep(idx, { command: e.target.value })}
                      rows={Math.max(1, step.command.split('\n').length)}
                      className="w-full resize-y rounded-[12px] bg-[#16181B] px-3 py-1.5 font-mono text-[19px] text-[#F1F2F4] focus:outline-none focus:ring-1 focus:ring-[#F2541B]"
                    />
                  ) : (
                    <pre className="whitespace-pre-wrap font-mono text-[20px] font-semibold leading-snug text-[#F1F2F4]">
                      {step.command}
                    </pre>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => void copyCommand(step.id, step.command)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#454954] bg-[#2E3138] hover:bg-[#3A3E47] px-3.5 py-1.5 text-xs font-semibold text-[#EAEBEC] cursor-pointer"
                  >
                    {copiedId === step.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#A4C639]" />
                        <span className="text-[#A4C639]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  {editMode && slide.steps.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeStep(idx)}
                      aria-label="Delete command step"
                      className="rounded-full p-1.5 text-[#9EA3A8] hover:bg-[#3B1818] hover:text-[#FCA5A5] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              {(step.output || editMode) && (
                <div className="rounded-[16px] bg-[#141619] px-4 py-3">
                  {editMode ? (
                    <textarea
                      value={step.output}
                      onKeyDown={(e) => e.stopPropagation()}
                      onChange={(e) => updateStep(idx, { output: e.target.value })}
                      rows={Math.max(2, step.output.split('\n').length)}
                      placeholder="Prepared terminal output..."
                      className="w-full resize-y bg-transparent font-mono text-[17px] leading-relaxed text-[#A4C639] focus:outline-none"
                    />
                  ) : (
                    <pre className="whitespace-pre-wrap font-mono text-[17px] leading-relaxed text-[#A4C639]">
                      {step.output}
                    </pre>
                  )}
                </div>
              )}

              <div className="flex items-baseline gap-2 px-1 text-[20px]">
                <span className="text-sm font-semibold uppercase tracking-wide text-[#F2541B] shrink-0">
                  Say what this does:
                </span>
                {editMode ? (
                  <input
                    type="text"
                    value={step.plainMeaning}
                    onKeyDown={(e) => e.stopPropagation()}
                    onChange={(e) => updateStep(idx, { plainMeaning: e.target.value })}
                    className="flex-1 rounded-[10px] bg-[#25282E] px-3 py-1 text-lg text-[#EAEBEC] focus:outline-none"
                  />
                ) : (
                  <span className="text-lg font-medium text-[#D1D3D6]">
                    {step.plainMeaning}
                  </span>
                )}
              </div>
            </div>
          ))}

          {editMode && (
            <button
              type="button"
              onClick={addStep}
              className="mt-2 inline-flex items-center gap-2 self-start rounded-full border border-dashed border-[#454954] px-4 py-2 text-xs font-semibold text-[#D1D3D6] hover:border-[#F2541B] hover:text-[#F2541B] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add Terminal Step</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. LIVE NODE GRAPH (Animated rqt_graph look-alike, editable in Edit mode)
// ─────────────────────────────────────────────────────────────────────────────
export function LiveNodeGraphView({
  slide,
  editMode,
  onUpdateSlide,
}: {
  slide: NodeGraphSlide;
  editMode: boolean;
  onUpdateSlide: (patch: Partial<NodeGraphSlide>) => void;
}) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [pulseTick, setPulseTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPulseTick((t) => (t + 1) % 100);
    }, 35);
    return () => window.clearInterval(id);
  }, []);

  const nodeMap = new Map(slide.nodes.map((n) => [n.id, n]));

  const updateNodeName = (nodeId: string, name: string) => {
    onUpdateSlide({
      nodes: slide.nodes.map((n) => (n.id === nodeId ? { ...n, name } : n)),
    });
  };

  const updateEdgeChannel = (edgeId: string, channel: string) => {
    onUpdateSlide({
      edges: slide.edges.map((e) => (e.id === edgeId ? { ...e, channel } : e)),
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-lg font-medium text-[#54575F]">Live ROS 2 graph</p>
        <EditableText
          as="h1"
          value={slide.title}
          editMode={editMode}
          onChange={(title) => onUpdateSlide({ title })}
          className="mt-1 text-[48px] md:text-[64px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
        />
      </div>

      <div className="apple-card p-6 md:p-8 flex flex-col gap-5">
        <div className="relative w-full overflow-hidden rounded-[20px] border border-[#D1D3D6] bg-[#E4E5E7]">
          <svg
            viewBox="0 0 800 320"
            className="w-full h-auto min-h-[260px]"
            role="img"
            aria-label="Interactive ROS 2 node graph"
          >
            <defs>
              <marker
                id="ros-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#262626" />
              </marker>
              <marker
                id="ros-arrow-orange"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#F2541B" />
              </marker>
            </defs>

            {/* Edges + Moving Packet Dots */}
            {slide.edges.map((edge, idx) => {
              const from = nodeMap.get(edge.from);
              const to = nodeMap.get(edge.to);
              if (!from || !to) return null;

              const x1 = (from.x / 100) * 800;
              const y1 = (from.y / 100) * 320;
              const x2 = (to.x / 100) * 800;
              const y2 = (to.y / 100) * 320;

              const dx = x2 - x1;
              const dy = y2 - y1;
              const len = Math.hypot(dx, dy) || 1;
              const ux = dx / len;
              const uy = dy / len;

              const sx = x1 + ux * 74;
              const sy = y1 + uy * 36;
              const ex = x2 - ux * 74;
              const ey = y2 - uy * 36;

              const isHighlighted =
                selectedNodeId === null ||
                selectedNodeId === edge.from ||
                selectedNodeId === edge.to;

              const t = ((pulseTick + idx * 24) % 100) / 100;
              const dotX = sx + (ex - sx) * t;
              const dotY = sy + (ey - sy) * t;
              const midX = (sx + ex) / 2;
              const midY = (sy + ey) / 2;

              const edgeColor =
                edge.kind === 'topic'
                  ? '#F2541B'
                  : edge.kind === 'service'
                    ? '#262626'
                    : '#6B8A14';

              return (
                <g key={edge.id} opacity={isHighlighted ? 1 : 0.25}>
                  <line
                    x1={sx}
                    y1={sy}
                    x2={ex}
                    y2={ey}
                    stroke={edgeColor}
                    strokeWidth="2.5"
                    strokeDasharray={edge.kind === 'service' ? '6 4' : undefined}
                    markerEnd={
                      edge.kind === 'topic' ? 'url(#ros-arrow-orange)' : 'url(#ros-arrow)'
                    }
                  />
                  <circle cx={dotX} cy={dotY} r="5.5" fill={edgeColor} />
                  <rect
                    x={midX - 78}
                    y={midY - 22}
                    width="156"
                    height="24"
                    rx="12"
                    fill="#EFF0F2"
                    stroke={edgeColor}
                    strokeWidth="1.25"
                  />
                  <text
                    x={midX}
                    y={midY - 6}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="monospace"
                    fill="#262626"
                  >
                    {edge.channel}
                  </text>
                </g>
              );
            })}

            {/* Nodes */}
            {slide.nodes.map((node) => {
              const cx = (node.x / 100) * 800;
              const cy = (node.y / 100) * 320;
              const isSelected = selectedNodeId === node.id;

              return (
                <g
                  key={node.id}
                  onClick={() =>
                    setSelectedNodeId((prev) => (prev === node.id ? null : node.id))
                  }
                  className="cursor-pointer"
                >
                  <rect
                    x={cx - 72}
                    y={cy - 30}
                    width="144"
                    height="60"
                    rx="30"
                    fill={isSelected ? '#262626' : '#EFF0F2'}
                    stroke={isSelected ? '#F2541B' : '#262626'}
                    strokeWidth={isSelected ? '3' : '2'}
                  />
                  <text
                    x={cx}
                    y={node.subtitle ? cy - 2 : cy + 5}
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="700"
                    fontFamily="monospace"
                    fill={isSelected ? '#EAEBEC' : '#262626'}
                  >
                    {node.name}
                  </text>
                  {node.subtitle && (
                    <text
                      x={cx}
                      y={cy + 16}
                      textAnchor="middle"
                      fontSize="11"
                      fill={isSelected ? '#D1D3D6' : '#54575F'}
                    >
                      {node.subtitle}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Editable node & channel names in Edit Mode */}
        {editMode && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-[18px] border border-[#D1D3D6] bg-[#E4E5E7] p-4">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#54575F]">
                Edit Node Names
              </span>
              {slide.nodes.map((node) => (
                <input
                  key={node.id}
                  type="text"
                  value={node.name}
                  onKeyDown={(e) => e.stopPropagation()}
                  onChange={(e) => updateNodeName(node.id, e.target.value)}
                  className="rounded-full border border-[#D1D3D6] bg-[#EFF0F2] px-3.5 py-1.5 font-mono text-sm font-medium text-[#262626]"
                />
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#54575F]">
                Edit Topic / Channel Names
              </span>
              {slide.edges.map((edge) => (
                <input
                  key={edge.id}
                  type="text"
                  value={edge.channel}
                  onKeyDown={(e) => e.stopPropagation()}
                  onChange={(e) => updateEdgeChannel(edge.id, e.target.value)}
                  className="rounded-full border border-[#D1D3D6] bg-[#EFF0F2] px-3.5 py-1.5 font-mono text-sm font-medium text-[#262626]"
                />
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 px-1">
          <EditableText
            value={slide.caption}
            editMode={editMode}
            onChange={(caption) => onUpdateSlide({ caption })}
            className="text-[22px] font-medium text-[#262626]"
          />
          {!editMode && (
            <span className="text-sm font-medium text-[#54575F]">
              Click any node to isolate its connections
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. MINI TURTLE SIMULATOR (Simulated turtlesim canvas + cmd_vel + pose)
// ─────────────────────────────────────────────────────────────────────────────
export function MiniTurtleSimView({
  slide,
  editMode,
  onUpdateSlide,
}: {
  slide: TurtleSimSlide;
  editMode: boolean;
  onUpdateSlide: (patch: Partial<TurtleSimSlide>) => void;
}) {
  const startX = slide.initialX ?? 5.54;
  const startY = slide.initialY ?? 5.54;
  const startTheta = slide.initialTheta ?? 0;

  const [pose, setPose] = useState({ x: startX, y: startY, theta: startTheta });
  const [trail, setTrail] = useState<{ x: number; y: number }[]>([
    { x: startX, y: startY },
  ]);
  const [lastTwist, setLastTwist] = useState({ linearX: 0, angularZ: 0 });
  const [keyboardDrive, setKeyboardDrive] = useState(false);

  useEffect(() => {
    setPose({ x: startX, y: startY, theta: startTheta });
    setTrail([{ x: startX, y: startY }]);
    setLastTwist({ linearX: 0, angularZ: 0 });
    setKeyboardDrive(false);
  }, [slide.id, startX, startY, startTheta]);

  const drive = useCallback((linearX: number, angularZ: number) => {
    setLastTwist({ linearX, angularZ });
    setPose((prev) => {
      const nextTheta = prev.theta + angularZ * 0.5;
      const dist = linearX * 0.45;
      const nx = Math.max(0.6, Math.min(10.5, prev.x + dist * Math.cos(nextTheta)));
      const ny = Math.max(0.6, Math.min(10.5, prev.y + dist * Math.sin(nextTheta)));
      setTrail((tr) => [...tr.slice(-120), { x: nx, y: ny }]);
      return { x: nx, y: ny, theta: nextTheta };
    });
  }, []);

  const resetTurtle = () => {
    setPose({ x: startX, y: startY, theta: startTheta });
    setTrail([{ x: startX, y: startY }]);
    setLastTwist({ linearX: 0, angularZ: 0 });
  };

  useEffect(() => {
    if (!keyboardDrive || editMode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        e.stopPropagation();
        drive(2.0, 0.0);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        e.stopPropagation();
        drive(-2.0, 0.0);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        drive(0.0, 1.5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        drive(0.0, -1.5);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [keyboardDrive, editMode, drive]);

  const toPxX = (x: number) => (x / 11.08) * 360;
  const toPxY = (y: number) => 360 - (y / 11.08) * 360;
  const deg = (-(pose.theta * 180) / Math.PI).toFixed(1);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-lg font-medium text-[#54575F]">Mini simulator · /turtlesim</p>
        <EditableText
          as="h1"
          value={slide.title}
          editMode={editMode}
          onChange={(title) => onUpdateSlide({ title })}
          className="mt-1 text-[48px] md:text-[64px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        {/* Turtlesim Canvas */}
        <div className="lg:col-span-6 apple-card p-5 flex flex-col items-center justify-center gap-4">
          <div className="w-full max-w-[360px] overflow-hidden rounded-[20px] border-2 border-[#262626] bg-[#4573B8] shadow-inner">
            <svg viewBox="0 0 360 360" className="w-full h-auto block" role="img" aria-label="Turtlesim simulation canvas">
              <polyline
                fill="none"
                stroke="#EAEBEC"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={trail.map((pt) => `${toPxX(pt.x)},${toPxY(pt.y)}`).join(' ')}
              />
              <g
                transform={`translate(${toPxX(pose.x)}, ${toPxY(pose.y)}) rotate(${deg})`}
              >
                <circle r="16" fill="#A4C639" stroke="#262626" strokeWidth="2.5" />
                <circle cx="14" cy="0" r="6" fill="#F2541B" stroke="#262626" strokeWidth="2" />
                <circle cx="-11" cy="-12" r="4.5" fill="#6B8A14" />
                <circle cx="-11" cy="12" r="4.5" fill="#6B8A14" />
              </g>
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => drive(0, 1.5)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D1D3D6] bg-[#E4E5E7] hover:bg-[#DCDDDF] px-4 py-2 text-sm font-semibold text-[#262626] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Turn Left</span>
            </button>
            <button
              type="button"
              onClick={() => drive(2.0, 0)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F2541B] hover:bg-[#D94612] px-5 py-2 text-sm font-semibold text-[#EAEBEC] cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
              <span>Drive</span>
            </button>
            <button
              type="button"
              onClick={() => drive(-2.0, 0)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D1D3D6] bg-[#E4E5E7] hover:bg-[#DCDDDF] px-4 py-2 text-sm font-semibold text-[#262626] cursor-pointer"
            >
              <ArrowDown className="h-4 w-4" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={() => drive(0, -1.5)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D1D3D6] bg-[#E4E5E7] hover:bg-[#DCDDDF] px-4 py-2 text-sm font-semibold text-[#262626] cursor-pointer"
            >
              <span>Turn Right</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Live Telemetry Inspector */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div className="rounded-[24px] border border-[#33363E] bg-[#1E2024] p-6 text-[#EAEBEC] flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-[#2F323A] pb-3">
              <span className="font-mono text-sm font-semibold text-[#F2541B]">
                /turtle1/cmd_vel (geometry_msgs/Twist)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setKeyboardDrive((v) => !v)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                    keyboardDrive
                      ? 'bg-[#A4C639] text-[#262626]'
                      : 'border border-[#454954] bg-[#2E3138] text-[#D1D3D6]'
                  }`}
                >
                  {keyboardDrive ? 'Arrow Keys: ON' : 'Use Arrow Keys'}
                </button>
                <button
                  type="button"
                  onClick={resetTurtle}
                  title="Call /clear and reset pose"
                  className="inline-flex items-center gap-1 rounded-full border border-[#454954] bg-[#2E3138] px-3 py-1 text-xs font-semibold text-[#EAEBEC] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>/clear</span>
                </button>
              </div>
            </div>

            <pre className="font-mono text-lg leading-relaxed text-[#F1F2F4]">
{`linear:
  x: ${lastTwist.linearX.toFixed(1)}   # forward/back m/s
angular:
  z: ${lastTwist.angularZ.toFixed(1)}   # spin rad/s`}
            </pre>

            <div className="border-t border-[#2F323A] pt-4">
              <div className="font-mono text-sm font-semibold text-[#A4C639] mb-2">
                /turtle1/pose (turtlesim/Pose)
              </div>
              <pre className="font-mono text-lg leading-relaxed text-[#D1D3D6]">
{`x: ${pose.x.toFixed(2)}   y: ${pose.y.toFixed(2)}   theta: ${pose.theta.toFixed(2)}`}
              </pre>
            </div>
          </div>

          <div className="apple-card p-6 flex items-baseline gap-2.5 text-[22px]">
            <span className="font-semibold text-[#F2541B] shrink-0">Try this:</span>
            <EditableText
              value={slide.tryThis}
              editMode={editMode}
              multiline
              onChange={(tryThis) => onUpdateSlide({ tryThis })}
              className="font-medium text-[#262626]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. MESSAGE FLOW ANIMATOR (Pub/Sub, Service, Action, QoS Mismatch)
// ─────────────────────────────────────────────────────────────────────────────
export function MessageFlowView({
  slide,
  revealStep,
  editMode,
  onAdvanceReveal,
  onResetReveal,
  onUpdateSlide,
}: {
  slide: MessageFlowSlide;
  revealStep: number;
  editMode: boolean;
  onAdvanceReveal: () => void;
  onResetReveal: () => void;
  onUpdateSlide: (patch: Partial<MessageFlowSlide>) => void;
}) {
  const activeIdx = editMode
    ? slide.steps.length - 1
    : Math.min(Math.max(revealStep, 0), Math.max(slide.steps.length - 1, 0));
  const currentStep = slide.steps[activeIdx] ?? slide.steps[0];
  const isDropped = currentStep?.status === 'dropped';

  const modeBadge =
    slide.mode === 'pubsub'
      ? 'Topic · Publish / Subscribe'
      : slide.mode === 'service'
        ? 'Service · Request / Response'
        : slide.mode === 'action'
          ? 'Action · Goal / Feedback / Result'
          : 'QoS Compatibility Check';

  const updateStep = (idx: number, patch: Partial<MessageFlowSlide['steps'][number]>) => {
    onUpdateSlide({
      steps: slide.steps.map((st, i) => (i === idx ? { ...st, ...patch } : st)),
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-lg font-medium text-[#54575F]">{modeBadge}</p>
          <EditableText
            as="h1"
            value={slide.title}
            editMode={editMode}
            onChange={(title) => onUpdateSlide({ title })}
            className="mt-1 text-[48px] md:text-[64px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
          />
        </div>

        {!editMode && (
          <div className="flex items-center gap-2.5">
            <span className="text-sm font-medium text-[#54575F] tabular-nums">
              Step {activeIdx + 1} / {slide.steps.length}
            </span>
            {activeIdx > 0 && (
              <button
                type="button"
                onClick={onResetReveal}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D1D3D6] bg-[#EFF0F2] px-4 py-2 text-sm font-semibold text-[#262626] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
            {activeIdx < slide.steps.length - 1 && (
              <button
                type="button"
                onClick={onAdvanceReveal}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F2541B] hover:bg-[#D94612] px-5 py-2 text-sm font-semibold text-[#EAEBEC] cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Next Step</span>
              </button>
            )}
          </div>
        )}
      </div>

      <div className="apple-card p-7 md:p-9 flex flex-col gap-7">
        {/* Visual Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
          <div className="rounded-[20px] border-2 border-[#262626] bg-[#E4E5E7] p-5 text-center">
            <div className="text-xs font-semibold uppercase tracking-wide text-[#54575F]">
              Sender
            </div>
            <EditableText
              value={slide.senderLabel}
              editMode={editMode}
              onChange={(senderLabel) => onUpdateSlide({ senderLabel })}
              className="mt-1 font-mono text-xl font-bold text-[#262626]"
            />
          </div>

          <div
            className={`rounded-[20px] border-2 p-5 text-center transition-colors ${
              isDropped
                ? 'border-[#B91C1C] bg-[#FEE2E2]'
                : currentStep?.status === 'ok'
                  ? 'border-[#A4C639] bg-[#A4C639]/20'
                  : 'border-[#F2541B] bg-[#F2541B]/12'
            }`}
          >
            <div className="text-xs font-semibold uppercase tracking-wide text-[#54575F]">
              {isDropped ? 'Packet Dropped!' : 'Channel / Wire'}
            </div>
            <EditableText
              value={slide.channelLabel}
              editMode={editMode}
              onChange={(channelLabel) => onUpdateSlide({ channelLabel })}
              className="mt-1 font-mono text-xl font-bold text-[#262626]"
            />
          </div>

          <div
            className={`rounded-[20px] border-2 p-5 text-center ${
              isDropped
                ? 'border-dashed border-[#9EA3A8] bg-[#E4E5E7]/50 opacity-65'
                : 'border-[#262626] bg-[#E4E5E7]'
            }`}
          >
            <div className="text-xs font-semibold uppercase tracking-wide text-[#54575F]">
              Receiver
            </div>
            <EditableText
              value={slide.receiverLabel}
              editMode={editMode}
              onChange={(receiverLabel) => onUpdateSlide({ receiverLabel })}
              className="mt-1 font-mono text-xl font-bold text-[#262626]"
            />
          </div>
        </div>

        {/* Steps Timeline */}
        <div className="flex flex-col gap-3">
          {slide.steps.map((st, idx) => {
            const isCurrent = idx === activeIdx;
            const isPast = idx < activeIdx;
            return (
              <div
                key={st.id}
                className={`flex items-start gap-4 rounded-[18px] border px-5 py-4 transition-all ${
                  isCurrent
                    ? st.status === 'dropped'
                      ? 'border-[#B91C1C] bg-[#FEE2E2]'
                      : 'border-[#F2541B] bg-[#E4E5E7]'
                    : isPast || editMode
                      ? 'border-[#D1D3D6] bg-[#E4E5E7]/60'
                      : 'border-[#D1D3D6]/60 bg-transparent opacity-45'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${
                    st.status === 'dropped'
                      ? 'bg-[#B91C1C] text-[#EAEBEC]'
                      : isCurrent
                        ? 'bg-[#F2541B] text-[#EAEBEC]'
                        : isPast
                          ? 'bg-[#A4C639] text-[#262626]'
                          : 'bg-[#D1D3D6] text-[#54575F]'
                  }`}
                >
                  {idx + 1}
                </span>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <EditableText
                    value={st.title}
                    editMode={editMode}
                    onChange={(title) => updateStep(idx, { title })}
                    className="text-xl font-semibold text-[#262626]"
                  />
                  <EditableText
                    value={st.detail}
                    editMode={editMode}
                    multiline
                    onChange={(detail) => updateStep(idx, { detail })}
                    className="text-lg font-medium text-[#54575F]"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. TF & URDF VISUALISER (Interactive TF Tree OR Link-and-Joint Slider)
// ─────────────────────────────────────────────────────────────────────────────
export function UrdfTfVisualiserView({
  slide,
  editMode,
  onUpdateSlide,
}: {
  slide: UrdfTfSlide;
  editMode: boolean;
  onUpdateSlide: (patch: Partial<UrdfTfSlide>) => void;
}) {
  const frames = slide.frames ?? [];
  const [selectedFrameId, setSelectedFrameId] = useState<string>(frames[0]?.id ?? '');
  const [jointValue, setJointValue] = useState<number>(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    setSelectedFrameId(frames[0]?.id ?? '');
    setJointValue(0);
    setAnimating(false);
  }, [slide.id]);

  useEffect(() => {
    if (!animating) return;
    let t = 0;
    const isContinuous = slide.jointConfig?.jointType === 'continuous';
    const id = window.setInterval(() => {
      if (isContinuous) {
        t += 4;
        setJointValue(t % 360);
      } else {
        t += 0.08;
        setJointValue(Math.round(Math.sin(t) * 60));
      }
    }, 40);
    return () => window.clearInterval(id);
  }, [animating, slide.jointConfig?.jointType]);

  const getFrameDepth = (frameId: string): number => {
    let depth = 0;
    const seen = new Set<string>();
    let cur = frames.find((f) => f.id === frameId);
    while (cur?.parentId && !seen.has(cur.id)) {
      seen.add(cur.id);
      const parent = frames.find((f) => f.id === cur?.parentId);
      if (!parent) break;
      depth += 1;
      cur = parent;
    }
    return depth;
  };

  const getBroadcasterLabel = (frame: (typeof frames)[number]): string => {
    if (!frame.parentId) return 'root frame (global map origin)';
    if (frame.linkType === 'static') return '/tf_static (robot_state_publisher)';
    const parent = frames.find((p) => p.id === frame.parentId);
    if (parent?.name === 'map') return '/tf (SLAM / AMCL localization)';
    return '/tf (odometry / joint_states)';
  };

  const selectedFrame = frames.find((f) => f.id === selectedFrameId) ?? frames[0];
  const joint = slide.jointConfig;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-lg font-medium text-[#54575F]">
          {slide.viewMode === 'tf-tree' ? 'TF2 Coordinate Tree' : 'URDF Link & Joint Explorer'}
        </p>
        <EditableText
          as="h1"
          value={slide.title}
          editMode={editMode}
          onChange={(title) => onUpdateSlide({ title })}
          className="mt-1 text-[48px] md:text-[64px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
        />
      </div>

      {slide.viewMode === 'tf-tree' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-7 apple-card p-6 md:p-8 flex flex-col gap-3">
            <div className="text-sm font-semibold uppercase tracking-wide text-[#54575F] mb-1">
              Click a frame to inspect its parent &amp; transform type
            </div>
            <div className="flex flex-col gap-2.5">
              {frames.map((fr, idx) => {
                const isSel = fr.id === selectedFrame?.id;
                const depth = getFrameDepth(fr.id);
                return (
                  <button
                    key={fr.id}
                    type="button"
                    onClick={() => setSelectedFrameId(fr.id)}
                    style={{ marginLeft: `${depth * 24}px` }}
                    className={`flex items-center justify-between gap-3 rounded-[16px] border px-4 py-3 text-left transition-colors cursor-pointer ${
                      isSel
                        ? 'border-[#F2541B] bg-[#262626] text-[#EAEBEC]'
                        : 'border-[#D1D3D6] bg-[#E4E5E7] text-[#262626] hover:border-[#262626]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-xs opacity-60">0{idx + 1}</span>
                      <span className="font-mono text-lg font-bold truncate">{fr.name}</span>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold shrink-0 ${
                        fr.linkType === 'static'
                          ? 'bg-[#D1D3D6] text-[#262626]'
                          : 'bg-[#A4C639] text-[#262626]'
                      }`}
                    >
                      {fr.linkType === 'static' ? 'static' : 'dynamic'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[24px] border border-[#33363E] bg-[#1E2024] p-7 text-[#EAEBEC] flex flex-col justify-between gap-5">
            {selectedFrame && (
              <div className="flex flex-col gap-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-[#F2541B]">
                  Selected Frame
                </div>
                <div className="font-mono text-3xl font-bold text-[#F1F2F4]">
                  {selectedFrame.name}
                </div>
                <div className="rounded-[16px] bg-[#141619] p-4 font-mono text-base leading-relaxed text-[#D1D3D6]">
                  <div>
                    parent:{' '}
                    <span className="text-[#A4C639]">
                      {frames.find((p) => p.id === selectedFrame.parentId)?.name ?? 'world root'}
                    </span>
                  </div>
                  <div>
                    broadcaster:{' '}
                    <span className="text-[#F1F2F4]">
                      {getBroadcasterLabel(selectedFrame)}
                    </span>
                  </div>
                  {selectedFrame.xyz && (
                    <div>
                      origin xyz: <span className="text-[#FF8A5B]">{selectedFrame.xyz}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            <EditableText
              value={slide.caption}
              editMode={editMode}
              multiline
              onChange={(caption) => onUpdateSlide({ caption })}
              className="text-lg font-medium text-[#D1D3D6]"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-6 apple-card p-6 flex flex-col items-center justify-between gap-5">
            <svg viewBox="0 0 360 220" className="w-full h-56" role="img" aria-label="Interactive URDF joint simulation">
              <line x1="20" y1="185" x2="340" y2="185" stroke="#9EA3A8" strokeWidth="2" />
              {/* Parent link */}
              <rect x="64" y="135" width="120" height="50" rx="10" fill="#262626" />
              <text x="124" y="165" textAnchor="middle" fill="#EAEBEC" fontSize="13" fontWeight="700" fontFamily="monospace">
                {joint?.parentName ?? 'base_link'}
              </text>

              {/* Joint + Child link */}
              {joint?.jointType === 'prismatic' ? (
                <g transform={`translate(${jointValue * 0.8}, 0)`}>
                  <rect x="150" y="75" width="90" height="36" rx="10" fill="#F2541B" />
                  <text x="195" y="98" textAnchor="middle" fill="#EAEBEC" fontSize="12" fontWeight="700" fontFamily="monospace">
                    {joint.childName}
                  </text>
                </g>
              ) : joint?.jointType === 'continuous' ? (
                <g>
                  <g transform={`translate(176, 130) rotate(${jointValue})`}>
                    <circle cx="0" cy="0" r="46" fill="#262626" stroke="#F2541B" strokeWidth="6" />
                    <line x1="-40" y1="0" x2="40" y2="0" stroke="#D1D3D6" strokeWidth="4" />
                    <line x1="0" y1="-40" x2="0" y2="40" stroke="#D1D3D6" strokeWidth="4" />
                    <circle cx="0" cy="-32" r="7" fill="#A4C639" />
                  </g>
                  <text x="240" y="92" fontSize="12" fontWeight="700" fontFamily="monospace" fill="#262626">
                    {joint.childName}
                  </text>
                </g>
              ) : (
                <g transform={`translate(176, 130) rotate(${jointValue})`}>
                  <rect x="-12" y="-92" width="24" height="92" rx="10" fill="#F2541B" />
                  <circle cx="0" cy="-92" r="10" fill="#A4C639" stroke="#262626" strokeWidth="2" />
                  <text x="20" y="-56" fontSize="12" fontWeight="700" fontFamily="monospace" fill="#262626">
                    {joint?.childName ?? 'arm_link'}
                  </text>
                </g>
              )}
              <circle cx="176" cy="130" r="9" fill="#EFF0F2" stroke="#F2541B" strokeWidth="3" />
            </svg>

            <div className="w-full flex flex-wrap items-center gap-3">
              <label className="flex-1 flex items-center gap-3 text-sm font-semibold text-[#262626]">
                <span className="font-mono whitespace-nowrap">
                  {joint?.jointType === 'prismatic'
                    ? `${(jointValue * 0.005).toFixed(2)} m`
                    : `${jointValue}°`}
                </span>
                <input
                  type="range"
                  min={joint?.jointType === 'continuous' ? 0 : -90}
                  max={joint?.jointType === 'continuous' ? 360 : 90}
                  value={jointValue}
                  onChange={(e) => {
                    setAnimating(false);
                    setJointValue(Number(e.target.value));
                  }}
                  className="w-full accent-[#F2541B] cursor-pointer"
                />
              </label>
              <button
                type="button"
                onClick={() => setAnimating((a) => !a)}
                className="rounded-full bg-[#262626] hover:bg-[#1C1C1E] px-4 py-2 text-xs font-semibold text-[#EAEBEC] cursor-pointer"
              >
                {animating ? 'Pause' : 'Animate'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-[24px] border border-[#33363E] bg-[#1E2024] p-6 text-[#EAEBEC] flex flex-col justify-between gap-4">
            <pre className="whitespace-pre-wrap font-mono text-[17px] leading-relaxed text-[#F1F2F4]">
{`<joint name="${joint?.jointName ?? 'arm_joint'}" type="${joint?.jointType ?? 'revolute'}">
  <parent link="${joint?.parentName ?? 'base_link'}"/>
  <child  link="${joint?.childName ?? 'arm_link'}"/>
  <origin xyz="${joint?.originXyz ?? '0 0 0.1'}" rpy="${joint?.originRpy ?? '0 0 0'}"/>
  <axis   xyz="${joint?.axis ?? '0 0 1'}"/>
</joint>`}
            </pre>

            <EditableText
              value={slide.caption}
              editMode={editMode}
              multiline
              onChange={(caption) => onUpdateSlide({ caption })}
              className="text-lg font-medium text-[#D1D3D6]"
            />
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. FUSION 360 STEP CARDS
// ─────────────────────────────────────────────────────────────────────────────
export function FusionStepCardView({
  slide,
  editMode,
  onUpdateSlide,
}: {
  slide: FusionStepSlide;
  editMode: boolean;
  onUpdateSlide: (patch: Partial<FusionStepSlide>) => void;
}) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  useEffect(() => {
    setActiveStepIdx(0);
  }, [slide.id]);

  const updateStep = (idx: number, patch: Partial<FusionStepSlide['steps'][number]>) => {
    onUpdateSlide({
      steps: slide.steps.map((st, i) => (i === idx ? { ...st, ...patch } : st)),
    });
  };

  const addStep = () => {
    onUpdateSlide({
      steps: [
        ...slide.steps,
        {
          id: `fs-${Date.now()}`,
          action: 'Next Click',
          detail: 'One short plain instruction.',
        },
      ],
    });
  };

  const removeStep = (idx: number) => {
    if (slide.steps.length <= 1) return;
    onUpdateSlide({ steps: slide.steps.filter((_, i) => i !== idx) });
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-lg font-medium text-[#54575F]">Fusion 360 workflow</p>
        <EditableText
          as="h1"
          value={slide.title}
          editMode={editMode}
          onChange={(title) => onUpdateSlide({ title })}
          className="mt-1 text-[48px] md:text-[64px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-7 flex flex-col gap-3">
          {slide.steps.map((step, idx) => {
            const isSel = idx === activeStepIdx;
            return (
              <div
                key={step.id}
                onClick={() => setActiveStepIdx(idx)}
                className={`apple-card flex items-start gap-4 p-5 transition-all ${
                  isSel ? 'ring-2 ring-[#F2541B]' : 'opacity-85 hover:opacity-100'
                } ${editMode ? '' : 'cursor-pointer'}`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold ${
                    isSel
                      ? 'bg-[#F2541B] text-[#EAEBEC]'
                      : 'bg-[#262626] text-[#EAEBEC]'
                  }`}
                >
                  {idx + 1}
                </span>

                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <EditableText
                    value={step.action}
                    editMode={editMode}
                    onChange={(action) => updateStep(idx, { action })}
                    className="text-xl font-semibold text-[#262626]"
                  />
                  <EditableText
                    value={step.detail}
                    editMode={editMode}
                    multiline
                    onChange={(detail) => updateStep(idx, { detail })}
                    className="text-lg font-medium text-[#54575F]"
                  />
                </div>

                {editMode && slide.steps.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeStep(idx);
                    }}
                    aria-label="Delete Fusion step"
                    className="rounded-full p-1.5 text-[#54575F] hover:bg-[#FEE2E2] hover:text-[#B91C1C] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            );
          })}

          {editMode && (
            <button
              type="button"
              onClick={addStep}
              className="mt-1 inline-flex items-center gap-2 self-start rounded-full border border-dashed border-[#B3B7C0] px-4 py-2 text-xs font-semibold text-[#54575F] hover:border-[#262626] hover:text-[#262626] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Step</span>
            </button>
          )}
        </div>

        <div className="lg:col-span-5">
          <MediaSlot
            image={slide.image}
            editMode={editMode}
            allowsEmptySlot={true}
            size="medium"
            onChangeMedia={(image: ImageAsset | undefined) => onUpdateSlide({ image })}
          />
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. IN THE LAB · HARDWARE & SAFETY SLIDE
// ─────────────────────────────────────────────────────────────────────────────
export function LabSafetySlideView({
  slide,
  editMode,
  onUpdateSlide,
}: {
  slide: LabSafetySlide;
  editMode: boolean;
  onUpdateSlide: (patch: Partial<LabSafetySlide>) => void;
}) {
  const [checked, setChecked] = useState<boolean[]>([]);

  useEffect(() => {
    setChecked(slide.checklist.map(() => false));
  }, [slide.id, slide.checklist.length]);

  const toggle = (idx: number) => {
    if (editMode) return;
    setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2541B] px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-[#EAEBEC]">
          <ShieldAlert className="h-3.5 w-3.5" />
          <span>In the lab · {slide.labCategory}</span>
        </span>
        {slide.isDraft && (
          <span className="rounded-full border border-[#D1D3D6] bg-[#EFF0F2] px-3 py-1 text-xs font-semibold text-[#54575F]">
            Draft
          </span>
        )}
      </div>

      <EditableText
        as="h1"
        value={slide.title}
        editMode={editMode}
        onChange={(title) => onUpdateSlide({ title })}
        className="text-[48px] md:text-[64px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* Safety Rule Banner */}
          <div className="flex items-start gap-4 rounded-[22px] border-2 border-[#F2541B] bg-[#F2541B]/10 p-6">
            <AlertTriangle className="mt-1 h-7 w-7 shrink-0 text-[#F2541B]" />
            <div className="flex-1">
              <div className="text-xs font-bold uppercase tracking-wide text-[#F2541B]">
                Safety Rule First
              </div>
              <EditableText
                value={slide.safetyRule}
                editMode={editMode}
                multiline
                onChange={(safetyRule) => onUpdateSlide({ safetyRule })}
                className="mt-1 text-[24px] font-semibold leading-snug text-[#262626]"
              />
            </div>
          </div>

          {/* Pre-Flight Checklist */}
          <div className="apple-card flex flex-col divide-y divide-[#D1D3D6] overflow-hidden">
            {slide.checklist.map((item, idx) => {
              const done = Boolean(checked[idx]);
              return (
                <div
                  key={idx}
                  onClick={() => toggle(idx)}
                  className={`flex items-start gap-4 p-5 ${
                    editMode ? '' : 'cursor-pointer hover:bg-[#E4E5E7]/60'
                  }`}
                >
                  <span
                    className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                      done
                        ? 'border-[#A4C639] bg-[#A4C639] text-[#262626]'
                        : 'border-[#9EA3A8]'
                    }`}
                  >
                    {done && <Check className="h-4 w-4 stroke-[3]" />}
                  </span>
                  <div className="flex-1">
                    <EditableText
                      value={item}
                      editMode={editMode}
                      multiline
                      onChange={(val) =>
                        onUpdateSlide({
                          checklist: slide.checklist.map((c, i) => (i === idx ? val : c)),
                        })
                      }
                      className={`text-[22px] font-medium leading-snug ${
                        done ? 'line-through text-[#54575F]' : 'text-[#262626]'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <MediaSlot
            image={slide.image}
            editMode={editMode}
            allowsEmptySlot={true}
            size="medium"
            onChangeMedia={(image: ImageAsset | undefined) => onUpdateSlide({ image })}
          />
        </div>
      </div>
    </div>
  );
}
