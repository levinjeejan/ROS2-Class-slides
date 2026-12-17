import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  GripVertical,
  Loader2,
  PanelLeftClose,
  Plus,
  Trash2,
} from 'lucide-react';
import { Module, Paper, Session, Slide } from '../types/course';

interface ClassSidebarProps {
  papers: Paper[];
  activePaperId: string;
  paper: Paper;
  activeModuleId: string;
  activeSessionId: string;
  activeSlideId: string;
  editMode: boolean;
  onSelectPaper: (paperId: string) => void;
  onSelectSlide: (moduleId: string, sessionId: string, slideId: string) => void;
  onCollapse: () => void;
  onAddModule: () => void;
  onDeleteModule: (modId: string) => void;
  onReorderModules: (fromIdx: number, toIdx: number) => void;
  onAddSession: (modId: string) => void;
  onDeleteSession: (modId: string, sessId: string) => void;
  onReorderSessions: (modId: string, fromIdx: number, toIdx: number) => void;
  onAddSlide: (modId: string, sessId: string, kind: Slide['kind']) => void;
  onDuplicateSlide: (modId: string, sessId: string, slideId: string) => void;
  onDeleteSlide: (modId: string, sessId: string, slideId: string) => void;
  onReorderSlides: (modId: string, sessId: string, fromIdx: number, toIdx: number) => void;
  downloadingPptId: string | null;
  onDownloadModulePpt: (mod: Module) => void;
  onDownloadSessionPpt: (mod: Module, sess: Session) => void;
}

type DragPayload =
  | { type: 'module'; modIdx: number }
  | { type: 'session'; modId: string; sessIdx: number }
  | { type: 'slide'; modId: string; sessId: string; slideIdx: number };

export function ClassSidebar({
  papers,
  activePaperId,
  paper,
  activeModuleId,
  activeSessionId,
  activeSlideId,
  editMode,
  onSelectPaper,
  onSelectSlide,
  onCollapse,
  onAddModule,
  onDeleteModule,
  onReorderModules,
  onAddSession,
  onDeleteSession,
  onReorderSessions,
  onAddSlide,
  onDuplicateSlide,
  onDeleteSlide,
  onReorderSlides,
  downloadingPptId,
  onDownloadModulePpt,
  onDownloadSessionPpt,
}: ClassSidebarProps) {
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({
    [activeModuleId]: true,
  });
  const [openSessions, setOpenSessions] = useState<Record<string, boolean>>({
    [activeSessionId]: true,
  });
  const [dragItem, setDragItem] = useState<DragPayload | null>(null);
  const [newSlideKind, setNewSlideKind] = useState<Slide['kind']>('code');

  useEffect(() => {
    setOpenModules((prev) => ({ ...prev, [activeModuleId]: true }));
    setOpenSessions((prev) => ({ ...prev, [activeSessionId]: true }));
  }, [activeModuleId, activeSessionId]);

  const toggleModule = (id: string) => {
    setOpenModules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSession = (id: string) => {
    setOpenSessions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <aside
      aria-label="Course Outline"
      className="frosted-chrome flex h-full w-80 shrink-0 flex-col border-r border-[#D1D3D6] text-[#262626]"
    >
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-[#D1D3D6] px-4 py-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-base font-semibold tracking-tight text-[#262626] truncate">
              {paper.title}
            </div>
            <div className="text-xs font-medium text-[#54575F]">
              {paper.totalSessionsLabel}
            </div>
          </div>

          <button
            type="button"
            onClick={onCollapse}
            aria-label="Collapse sidebar"
            className="rounded-full p-2 text-[#54575F] hover:bg-[#DCDDDF] hover:text-[#262626] transition-colors cursor-pointer"
          >
            <PanelLeftClose className="h-5 w-5" />
          </button>
        </div>

        {papers.length > 1 && (
          <div
            role="tablist"
            aria-label="Select Course Paper"
            className="grid grid-cols-2 gap-1 rounded-full border border-[#D1D3D6] bg-[#E4E5E7] p-0.5"
          >
            {papers.map((p) => {
              const isSelected = p.id === activePaperId;
              const shortLabel = p.id === 'paper-1' ? 'P1 · Python' : 'P2 · ROS 2';
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectPaper(p.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#262626] text-[#EAEBEC]'
                      : 'text-[#54575F] hover:text-[#262626]'
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Add Slide Type Selector in Edit Mode */}
      {editMode && (
        <div className="flex items-center justify-between gap-2 border-b border-[#D1D3D6] px-4 py-2.5 text-xs">
          <span className="font-medium text-[#54575F]">New slide type:</span>
          <select
            value={newSlideKind}
            onChange={(e) => setNewSlideKind(e.target.value as Slide['kind'])}
            onKeyDown={(e) => e.stopPropagation()}
            aria-label="Default new slide type"
            className="rounded-full border border-[#D1D3D6] bg-[#EFF0F2] px-3 py-1 text-xs font-medium text-[#262626]"
          >
            <option value="demo">Demo first</option>
            <option value="tool">Tool of the day</option>
            <option value="code">Code Card</option>
            <option value="theory">Theory Card</option>
            <option value="terminal">Terminal Replay</option>
            <option value="nodegraph">Live Node Graph</option>
            <option value="turtlesim">Mini Turtle Sim</option>
            <option value="msgflow">Message Flow</option>
            <option value="urdf">TF / URDF Viewer</option>
            <option value="fusion">Fusion 360 Step</option>
            <option value="armviz">2-Link Arm FK/IK</option>
            <option value="pidsim">PID Joint Tuner</option>
            <option value="plannersim">RRT / PRM Planner</option>
            <option value="moveitviz">MoveIt 2 Debug</option>
            <option value="lab">In the Lab (Safety)</option>
            <option value="challenge">Challenge</option>
            <option value="ship">Ship it</option>
            <option value="exit">Exit ticket</option>
            <option value="note">AI / Homework</option>
            <option value="mindmap">Mind-Map</option>
          </select>
        </div>
      )}

      {/* Module / Session / Slide Tree */}
      <nav className="flex-1 overflow-y-auto px-3 py-3">
        <div className="flex flex-col gap-1.5">
          {paper.modules.map((mod, modIdx) => {
            const isModOpen = !!openModules[mod.id];
            const isModActive = mod.id === activeModuleId;

            return (
              <div
                key={mod.id}
                draggable={editMode}
                onDragStart={(e) => {
                  if (!editMode) return;
                  e.stopPropagation();
                  setDragItem({ type: 'module', modIdx });
                }}
                onDragOver={(e) => {
                  if (editMode && dragItem?.type === 'module') e.preventDefault();
                }}
                onDrop={(e) => {
                  if (!editMode || dragItem?.type !== 'module') return;
                  e.preventDefault();
                  e.stopPropagation();
                  if (dragItem.modIdx !== modIdx) {
                    onReorderModules(dragItem.modIdx, modIdx);
                  }
                  setDragItem(null);
                }}
                className="flex flex-col"
              >
                <div className="flex items-center gap-1">
                  {editMode && (
                    <GripVertical className="h-4 w-4 shrink-0 text-[#9EA3A8] cursor-grab" />
                  )}

                  <button
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    className={`flex flex-1 min-w-0 items-center justify-between gap-2 rounded-[14px] px-3 py-2 text-left transition-colors cursor-pointer ${
                      isModActive
                        ? 'bg-[#DCDDDF] text-[#262626] font-semibold'
                        : 'text-[#262626] hover:bg-[#DCDDDF]/60 font-medium'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {isModOpen ? (
                        <ChevronDown className="h-4 w-4 shrink-0 text-[#54575F]" />
                      ) : (
                        <ChevronRight className="h-4 w-4 shrink-0 text-[#54575F]" />
                      )}
                      <span className="font-mono text-xs font-semibold text-[#F2541B] shrink-0">
                        {mod.code}
                      </span>
                      <span className="text-sm truncate">{mod.title}</span>
                    </div>

                    {mod.isDraft && (
                      <span className="text-[11px] font-medium text-[#54575F] shrink-0">
                        Draft
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onDownloadModulePpt(mod)}
                    disabled={downloadingPptId !== null}
                    title={`Download ${mod.code}: ${mod.title} as PowerPoint (.pptx)`}
                    aria-label={`Download ${mod.code} as PPT`}
                    className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold text-[#54575F] hover:bg-[#DCDDDF] hover:text-[#F2541B] disabled:opacity-50 transition-colors shrink-0 cursor-pointer disabled:cursor-wait"
                  >
                    {downloadingPptId === mod.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#F2541B]" />
                    ) : (
                      <Download className="h-3.5 w-3.5" />
                    )}
                    <span>PPT</span>
                  </button>

                  {editMode && paper.modules.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeleteModule(mod.id)}
                      aria-label={`Delete ${mod.title}`}
                      className="rounded-full p-1.5 text-[#54575F] hover:bg-[#FEE2E2] hover:text-[#B91C1C] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {isModOpen && (
                  <div className="ml-4 mt-1 flex flex-col gap-1 border-l border-[#D1D3D6] pl-2.5">
                    {mod.sessions.map((sess, sessIdx) => {
                      const isSessOpen = !!openSessions[sess.id];
                      const isSessActive = sess.id === activeSessionId;

                      return (
                        <div
                          key={sess.id}
                          draggable={editMode}
                          onDragStart={(e) => {
                            if (!editMode) return;
                            e.stopPropagation();
                            setDragItem({ type: 'session', modId: mod.id, sessIdx });
                          }}
                          onDragOver={(e) => {
                            if (
                              editMode &&
                              dragItem?.type === 'session' &&
                              dragItem.modId === mod.id
                            ) {
                              e.preventDefault();
                            }
                          }}
                          onDrop={(e) => {
                            if (
                              !editMode ||
                              dragItem?.type !== 'session' ||
                              dragItem.modId !== mod.id
                            ) {
                              return;
                            }
                            e.preventDefault();
                            e.stopPropagation();
                            if (dragItem.sessIdx !== sessIdx) {
                              onReorderSessions(mod.id, dragItem.sessIdx, sessIdx);
                            }
                            setDragItem(null);
                          }}
                          className="flex flex-col"
                        >
                          <div className="flex items-center gap-1">
                            {editMode && (
                              <GripVertical className="h-3.5 w-3.5 shrink-0 text-[#9EA3A8] cursor-grab" />
                            )}

                            <button
                              type="button"
                              onClick={() => toggleSession(sess.id)}
                              className={`flex flex-1 min-w-0 items-center gap-1.5 rounded-[12px] px-2.5 py-1.5 text-left text-sm transition-colors cursor-pointer ${
                                isSessActive
                                  ? 'font-semibold text-[#262626]'
                                  : 'font-medium text-[#54575F] hover:text-[#262626]'
                              }`}
                            >
                              {isSessOpen ? (
                                <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                              ) : (
                                <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                              )}
                              <span className="font-mono text-xs tabular-nums shrink-0">
                                S{sess.number}
                              </span>
                              <span className="truncate">{sess.title}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => onDownloadSessionPpt(mod, sess)}
                              disabled={downloadingPptId !== null}
                              title={`Download S${sess.number}: ${sess.title} as PowerPoint (.pptx)`}
                              aria-label={`Download S${sess.number} as PPT`}
                              className="inline-flex items-center gap-1 rounded-full px-1.5 py-1 text-[10px] font-semibold text-[#54575F] hover:bg-[#DCDDDF] hover:text-[#F2541B] disabled:opacity-50 transition-colors shrink-0 cursor-pointer disabled:cursor-wait"
                            >
                              {downloadingPptId === sess.id ? (
                                <Loader2 className="h-3 w-3 animate-spin text-[#F2541B]" />
                              ) : (
                                <Download className="h-3 w-3" />
                              )}
                              <span>PPT</span>
                            </button>

                            {editMode && mod.sessions.length > 1 && (
                              <button
                                type="button"
                                onClick={() => onDeleteSession(mod.id, sess.id)}
                                aria-label={`Delete Session ${sess.number}`}
                                className="rounded-full p-1 text-[#54575F] hover:bg-[#FEE2E2] hover:text-[#B91C1C] cursor-pointer"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            )}
                          </div>

                          {isSessOpen && (
                            <div className="ml-4 mt-0.5 mb-1.5 flex flex-col gap-0.5 border-l border-[#D1D3D6] pl-2">
                              {sess.slides.map((sl, slideIdx) => {
                                const isSlideActive = sl.id === activeSlideId;

                                return (
                                  <div
                                    key={sl.id}
                                    draggable={editMode}
                                    onDragStart={(e) => {
                                      if (!editMode) return;
                                      e.stopPropagation();
                                      setDragItem({
                                        type: 'slide',
                                        modId: mod.id,
                                        sessId: sess.id,
                                        slideIdx,
                                      });
                                    }}
                                    onDragOver={(e) => {
                                      if (
                                        editMode &&
                                        dragItem?.type === 'slide' &&
                                        dragItem.modId === mod.id &&
                                        dragItem.sessId === sess.id
                                      ) {
                                        e.preventDefault();
                                      }
                                    }}
                                    onDrop={(e) => {
                                      if (
                                        !editMode ||
                                        dragItem?.type !== 'slide' ||
                                        dragItem.modId !== mod.id ||
                                        dragItem.sessId !== sess.id
                                      ) {
                                        return;
                                      }
                                      e.preventDefault();
                                      e.stopPropagation();
                                      if (dragItem.slideIdx !== slideIdx) {
                                        onReorderSlides(mod.id, sess.id, dragItem.slideIdx, slideIdx);
                                      }
                                      setDragItem(null);
                                    }}
                                    className="group flex items-center gap-1"
                                  >
                                    {editMode && (
                                      <GripVertical className="h-3 w-3 shrink-0 text-[#9EA3A8] cursor-grab" />
                                    )}

                                    <button
                                      type="button"
                                      onClick={() => onSelectSlide(mod.id, sess.id, sl.id)}
                                      className={`flex flex-1 min-w-0 items-center gap-2 rounded-full px-3 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                                        isSlideActive
                                          ? 'bg-[#262626] text-[#EAEBEC] font-semibold'
                                          : 'text-[#54575F] hover:bg-[#DCDDDF] hover:text-[#262626]'
                                      }`}
                                    >
                                      <span className="font-mono tabular-nums opacity-70 shrink-0">
                                        {slideIdx + 1}.
                                      </span>
                                      <span className="truncate">{sl.title}</span>
                                    </button>

                                    {editMode && (
                                      <div className="flex items-center shrink-0">
                                        <button
                                          type="button"
                                          onClick={() => onDuplicateSlide(mod.id, sess.id, sl.id)}
                                          aria-label="Duplicate slide"
                                          className="rounded-full p-1 text-[#54575F] hover:text-[#262626] cursor-pointer"
                                        >
                                          <Copy className="h-3 w-3" />
                                        </button>
                                        {sess.slides.length > 1 && (
                                          <button
                                            type="button"
                                            onClick={() => onDeleteSlide(mod.id, sess.id, sl.id)}
                                            aria-label="Delete slide"
                                            className="rounded-full p-1 text-[#54575F] hover:text-[#B91C1C] cursor-pointer"
                                          >
                                            <Trash2 className="h-3 w-3" />
                                          </button>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}

                              {editMode && (
                                <button
                                  type="button"
                                  onClick={() => onAddSlide(mod.id, sess.id, newSlideKind)}
                                  className="mt-1 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-[#F2541B] hover:bg-[#DCDDDF] cursor-pointer"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                  <span>Add {newSlideKind} slide</span>
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}

                    {editMode && (
                      <button
                        type="button"
                        onClick={() => onAddSession(mod.id)}
                        className="mt-1 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-[#54575F] hover:bg-[#DCDDDF] hover:text-[#262626] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add Session</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {editMode && (
            <button
              type="button"
              onClick={onAddModule}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-dashed border-[#B3B7C0] px-4 py-2 text-xs font-semibold text-[#54575F] hover:border-[#262626] hover:text-[#262626] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Module</span>
            </button>
          )}
        </div>
      </nav>
    </aside>
  );
}
