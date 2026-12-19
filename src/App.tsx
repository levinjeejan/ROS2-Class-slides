import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Maximize2,
  MessageSquare,
  Minimize2,
  PanelLeftOpen,
  Pencil,
  RotateCcw,
  Save,
  Upload,
  X,
} from 'lucide-react';
import { INITIAL_CURRICULUM } from './data/courseData';
import { CourseCurriculum, Module, Session, Slide, TeachingLevel } from './types/course';
import { ClassSidebar } from './components/ClassSidebar';
import { GlobalTimerPill } from './components/GlobalTimerPill';
import { MindMapSlideView } from './components/MindMapSlideView';
import { TheoryCard, getTheoryMaxSteps } from './components/TheoryCard';
import { EditableText } from './components/EditableText';
import {
  SaveTargetStatus,
  clearCurriculumFile,
  loadCurriculumFromFile,
  saveCurriculumToFile,
} from './utils/filePersistence';
import { getPyodideInstance } from './utils/pyodideRunner';

const SlideEmbedsPanel = lazy(() =>
  import('./components/SlideEmbedsPanel').then((m) => ({ default: m.SlideEmbedsPanel }))
);

const CodeCard = lazy(() =>
  import('./components/CodeCard').then((m) => ({ default: m.CodeCard }))
);
const ChallengeSlideView = lazy(() =>
  import('./components/SessionSlides').then((m) => ({ default: m.ChallengeSlideView }))
);
const DemoSlideView = lazy(() =>
  import('./components/SessionSlides').then((m) => ({ default: m.DemoSlideView }))
);
const ExamSlideView = lazy(() =>
  import('./components/SessionSlides').then((m) => ({ default: m.ExamSlideView }))
);
const ExitTicketSlideView = lazy(() =>
  import('./components/SessionSlides').then((m) => ({ default: m.ExitTicketSlideView }))
);
const NoteSlideView = lazy(() =>
  import('./components/SessionSlides').then((m) => ({ default: m.NoteSlideView }))
);
const ShipSlideView = lazy(() =>
  import('./components/SessionSlides').then((m) => ({ default: m.ShipSlideView }))
);
const TeachbackSlideView = lazy(() =>
  import('./components/SessionSlides').then((m) => ({ default: m.TeachbackSlideView }))
);
const ToolSlideView = lazy(() =>
  import('./components/SessionSlides').then((m) => ({ default: m.ToolSlideView }))
);
const FusionStepCardView = lazy(() =>
  import('./components/RosInteractiveSlides').then((m) => ({ default: m.FusionStepCardView }))
);
const LabSafetySlideView = lazy(() =>
  import('./components/RosInteractiveSlides').then((m) => ({ default: m.LabSafetySlideView }))
);
const LiveNodeGraphView = lazy(() =>
  import('./components/RosInteractiveSlides').then((m) => ({ default: m.LiveNodeGraphView }))
);
const MessageFlowView = lazy(() =>
  import('./components/RosInteractiveSlides').then((m) => ({ default: m.MessageFlowView }))
);
const MiniTurtleSimView = lazy(() =>
  import('./components/RosInteractiveSlides').then((m) => ({ default: m.MiniTurtleSimView }))
);
const TerminalReplayView = lazy(() =>
  import('./components/RosInteractiveSlides').then((m) => ({ default: m.TerminalReplayView }))
);
const UrdfTfVisualiserView = lazy(() =>
  import('./components/RosInteractiveSlides').then((m) => ({ default: m.UrdfTfVisualiserView }))
);
const ArmKinematicsView = lazy(() =>
  import('./components/ManipulatorSlides').then((m) => ({ default: m.ArmKinematicsView }))
);
const MoveItDebugView = lazy(() =>
  import('./components/ManipulatorSlides').then((m) => ({ default: m.MoveItDebugView }))
);
const PidSimulatorView = lazy(() =>
  import('./components/ManipulatorSlides').then((m) => ({ default: m.PidSimulatorView }))
);
const Planner2DView = lazy(() =>
  import('./components/ManipulatorSlides').then((m) => ({ default: m.Planner2DView }))
);

function SlideLoadingFallback() {
  return (
    <div className="apple-card flex min-h-[320px] w-full animate-pulse flex-col justify-center gap-4 p-10">
      <div className="h-6 w-44 rounded-full bg-[#DCDDE0]" />
      <div className="h-12 w-3/4 rounded-2xl bg-[#DCDDE0]" />
      <div className="h-40 w-full rounded-2xl bg-[#E4E5E7]" />
    </div>
  );
}

const STORAGE_KEY = 'robopy-curriculum-v4';
const LEVEL_STORAGE_KEY = 'robopy-teaching-level';

function loadSavedLevel(): TeachingLevel {
  try {
    const raw = localStorage.getItem(LEVEL_STORAGE_KEY);
    if (raw === 'foundation' || raw === 'core' || raw === 'stretch') {
      return raw;
    }
  } catch {
    // Fallback
  }
  return 'core';
}

interface FlatSlideRef {
  module: Module;
  session: Session;
  slide: Slide;
  slideIndexInSession: number;
}

interface LoadedCurriculumState {
  curriculum: CourseCurriculum;
  paper2Ready: boolean;
  needsPaper2Upgrade: boolean;
}

function loadSavedCurriculumState(): LoadedCurriculumState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as CourseCurriculum;
      if (parsed && Array.isArray(parsed.papers) && parsed.papers.length > 0) {
        const savedP2Count = Array.isArray(parsed.papers[1]?.modules)
          ? parsed.papers[1].modules.length
          : 0;
        const paper2Ready = savedP2Count >= 5;
        return {
          curriculum: parsed,
          paper2Ready,
          needsPaper2Upgrade: Boolean(parsed.papers[1] && !paper2Ready),
        };
      }
    }
  } catch {
    // Fallback to initial
  }
  return { curriculum: INITIAL_CURRICULUM, paper2Ready: false, needsPaper2Upgrade: false };
}

function createSlideTemplate(kind: Slide['kind']): Slide {
  const id = `sl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const presenterNotes = {
    say: 'Explain the single main idea slowly.',
    ask: 'Ask one student to predict what happens next.',
  };

  switch (kind) {
    case 'mindmap':
      return {
        id,
        kind: 'mindmap',
        block: 'mindmap',
        isRecap: false,
        title: 'Master Mind-Map',
        subtitle: 'Module Overview',
        centerLabel: 'New Topic',
        branches: [
          { id: `${id}-1`, label: 'First Idea' },
          { id: `${id}-2`, label: 'Second Idea' },
          { id: `${id}-3`, label: 'Third Idea' },
          { id: `${id}-4`, label: 'Fourth Idea' },
        ],
        presenterNotes,
      };
    case 'demo':
      return {
        id,
        kind: 'demo',
        block: 'demo',
        title: 'Watch this run.',
        promptLine: 'Watch this short script run before we break it down.',
        question: 'How do you think this works?',
        demoCode: 'print("Robot ready!")',
        demoOutput: 'Robot ready!',
        allowsMediaSlot: true,
        presenterNotes,
      };
    case 'tool':
      return {
        id,
        kind: 'tool',
        block: 'tool',
        title: 'Tool of the Day',
        toolName: 'New Tool',
        whatItIs: 'What this tool is in one short sentence.',
        whyUsed: 'Why robots need it in one short sentence.',
        allowsMediaSlot: true,
        presenterNotes,
      };
    case 'theory':
      return {
        id,
        kind: 'theory',
        block: 'theory',
        title: 'New Concept',
        inPlainWords: 'Explain this idea in one simple sentence.',
        thinkOfItLike: 'An everyday comparison a 5-year-old knows.',
        robotExample: 'A one-line robot use case.',
        watchOut: 'One common mistake to avoid.',
        presenterNotes,
      };
    case 'challenge':
      return {
        id,
        kind: 'challenge',
        block: 'challenge',
        title: 'Pair Challenge',
        task: 'Describe the changed task for pairs.',
        pairGoal: 'Driver types; navigator checks every line.',
        hint: 'Give a helpful hint here.',
        modelSolution: 'print("Solved!")',
        starterCode: '# write your solution below\n',
        allowsMediaSlot: true,
        presenterNotes,
      };
    case 'ship':
      return {
        id,
        kind: 'ship',
        block: 'ship',
        title: 'Ship It',
        commitMessage: 'feat: complete session exercise',
        readmeLine: 'Built and tested today’s robotics script.',
        recordingTip: 'Record 15 seconds running your script.',
        linkedinDraft: 'Today I built and shipped a new robotics Python exercise.',
        presenterNotes,
      };
    case 'exit':
      return {
        id,
        kind: 'exit',
        block: 'exit',
        title: 'Exit Ticket',
        question: 'Write one quick check question for the room.',
        answer: 'Write the plain-English answer.',
        presenterNotes,
      };
    case 'note':
      return {
        id,
        kind: 'note',
        block: 'note',
        title: 'AI Angle & Homework',
        category: 'Homework',
        lines: [
          'AI angle: Explain every line before trusting generated code.',
          'Homework: Try changing two values at home.',
          'Bring one question to next class.',
        ],
        presenterNotes,
      };
    case 'terminal':
      return {
        id,
        kind: 'terminal',
        block: 'build',
        title: 'Run in Terminal',
        note: 'Prepared output. Verify on the lab machine.',
        steps: [
          {
            id: `${id}-1`,
            command: 'ros2 node list',
            output: '/turtlesim',
            plainMeaning: 'Lists every active ROS 2 node on the network.',
          },
        ],
        presenterNotes,
      };
    case 'nodegraph':
      return {
        id,
        kind: 'nodegraph',
        block: 'demo',
        title: 'Live Node Graph',
        nodes: [
          { id: `${id}-n1`, name: '/teleop_turtle', subtitle: 'Publisher', x: 24, y: 50 },
          { id: `${id}-n2`, name: '/turtlesim', subtitle: 'Subscriber', x: 76, y: 50 },
        ],
        edges: [
          {
            id: `${id}-e1`,
            from: `${id}-n1`,
            to: `${id}-n2`,
            channel: '/turtle1/cmd_vel',
            kind: 'topic',
          },
        ],
        caption: 'Two nodes talking over one named topic.',
        presenterNotes,
      };
    case 'turtlesim':
      return {
        id,
        kind: 'turtlesim',
        block: 'demo',
        title: 'Drive Turtlesim Live',
        tryThis: 'Click Drive or Turn to watch cmd_vel move the turtle.',
        presenterNotes,
      };
    case 'msgflow':
      return {
        id,
        kind: 'msgflow',
        block: 'theory',
        title: 'Message Flow',
        mode: 'pubsub',
        senderLabel: '/talker',
        channelLabel: '/chatter',
        receiverLabel: '/listener',
        steps: [
          { id: `${id}-1`, title: 'Publish', detail: 'Sender drops a message onto the topic.', status: 'active' },
          { id: `${id}-2`, title: 'Deliver', detail: 'Every subscriber listening receives a copy.', status: 'ok' },
        ],
        presenterNotes,
      };
    case 'urdf':
      return {
        id,
        kind: 'urdf',
        block: 'theory',
        title: 'Robot Frames & Joints',
        viewMode: 'joint-sim',
        jointConfig: {
          parentName: 'base_link',
          childName: 'arm_link',
          jointName: 'arm_joint',
          jointType: 'revolute',
          originXyz: '0 0 0.1',
          originRpy: '0 0 0',
          axis: '0 0 1',
        },
        caption: 'Drag the slider to test how the child link moves around the joint.',
        presenterNotes,
      };
    case 'fusion':
      return {
        id,
        kind: 'fusion',
        block: 'tool',
        title: 'Fusion 360 Steps',
        allowsMediaSlot: true,
        steps: [
          { id: `${id}-1`, action: 'Create Sketch', detail: 'Pick a plane and draw the 2D shape.' },
          { id: `${id}-2`, action: 'Extrude', detail: 'Pull the 2D profile into a solid 3D body.' },
        ],
        presenterNotes,
      };
    case 'lab':
      return {
        id,
        kind: 'lab',
        block: 'tool',
        title: 'In the Lab: Safety Check',
        labCategory: 'Lab Robot',
        isDraft: true,
        safetyRule: 'Keep one hand near the E-stop and check ROS_DOMAIN_ID first.',
        checklist: [
          'Verify battery voltage and wheel clearance.',
          'Set ROS_DOMAIN_ID so you do not drive a classmate robot.',
        ],
        allowsMediaSlot: true,
        presenterNotes,
      };
    case 'armviz':
      return {
        id,
        kind: 'armviz',
        block: 'demo',
        mode: 'fk',
        l1Meters: 0.4,
        l2Meters: 0.3,
        title: '2-Link Arm FK & IK',
        caption: 'Drag sliders or click targets to test how angles move the hand.',
        presenterNotes,
      };
    case 'pidsim':
      return {
        id,
        kind: 'pidsim',
        block: 'demo',
        initialKp: 12,
        initialKi: 0,
        initialKd: 0,
        title: 'PID Joint Tuner',
        caption: 'Adjust Kp, Ki, and Kd to see overshoot, droop, and settling.',
        presenterNotes,
      };
    case 'plannersim':
      return {
        id,
        kind: 'plannersim',
        block: 'demo',
        defaultAlgorithm: 'rrt',
        title: '2D RRT & PRM Obstacle Planner',
        caption: 'Switch between RRT and PRM and test path shortcutting.',
        presenterNotes,
      };
    case 'moveitviz':
      return {
        id,
        kind: 'moveitviz',
        block: 'demo',
        title: 'MoveIt 2 Goals & Failure Log',
        caption: 'Compare Joint vs Cartesian goals and diagnose real planning failures.',
        presenterNotes,
      };
    case 'code':
    default:
      return {
        id,
        kind: 'code',
        block: 'build',
        title: 'Build-Along Chunk',
        language: 'python',
        code: '# write a simple comment on every line\nprint("Hello robot")',
        tryThis: 'Change the message inside quotes and click Run.',
        expectedOutput: 'Hello robot',
        presenterNotes,
      };
  }
}

function getStepCountForSlide(slide: Slide, level: TeachingLevel): number {
  switch (slide.kind) {
    case 'mindmap':
      return slide.isRecap ? 1 : slide.branches.length;
    case 'theory':
      return getTheoryMaxSteps(slide, level);
    case 'terminal':
      return slide.steps.length;
    case 'msgflow':
      return Math.max(0, slide.steps.length - 1);
    case 'challenge':
      return 2; // 1 = hint, 2 = model solution
    case 'exit':
      return 1; // 1 = answer
    default:
      return 0;
  }
}

export default function App() {
  const [initialState] = useState<LoadedCurriculumState>(loadSavedCurriculumState);
  const [curriculum, setCurriculum] = useState<CourseCurriculum>(initialState.curriculum);
  const [paper2Ready, setPaper2Ready] = useState<boolean>(initialState.paper2Ready);
  const [paper2Loading, setPaper2Loading] = useState<boolean>(false);
  const [activePaperId, setActivePaperId] = useState<string>('paper-1');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [level, setLevel] = useState<TeachingLevel>(loadSavedLevel);

  // Modes
  const [presentMode, setPresentMode] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notesOpen, setNotesOpen] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [importError, setImportError] = useState('');
  const [downloadingPptId, setDownloadingPptId] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveTargetStatus>('idle');

  // Progressive step reveal inside a slide
  const [revealStep, setRevealStep] = useState(1);

  // Global 2-hour class timer
  const [timerLengthMinutes, setTimerLengthMinutes] = useState(120);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState(120 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // In Present mode, timer pill fades out after 3s of no mouse movement
  const [timerVisibleInPresent, setTimerVisibleInPresent] = useState(true);
  const fadeTimeoutRef = useRef<number | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const activePaperIndex = Math.max(
    0,
    curriculum.papers.findIndex((p) => p.id === activePaperId)
  );
  const activePaper = curriculum.papers[activePaperIndex] ?? curriculum.papers[0];

  const flatSlides = useMemo<FlatSlideRef[]>(() => {
    const list: FlatSlideRef[] = [];
    for (const mod of activePaper.modules) {
      for (const sess of mod.sessions) {
        sess.slides.forEach((slide, idx) => {
          list.push({ module: mod, session: sess, slide, slideIndexInSession: idx });
        });
      }
    }
    return list;
  }, [activePaper]);

  const safeIndex = Math.min(currentIndex, Math.max(flatSlides.length - 1, 0));
  const current = flatSlides[safeIndex] ?? flatSlides[0];

  const fileHydratedRef = useRef(false);
  const skipNextAutosaveRef = useRef(false);
  const hasUserEditedRef = useRef(false);

  // Hydrate saved edits from the file on disk (migrating existing localStorage edits once if no file exists yet)
  useEffect(() => {
    let active = true;
    loadCurriculumFromFile().then((serverState) => {
      if (!active || hasUserEditedRef.current) {
        fileHydratedRef.current = true;
        return;
      }
      if (serverState?.exists && serverState.curriculum?.papers?.length) {
        const savedP2Count = Array.isArray(serverState.curriculum.papers[1]?.modules)
          ? serverState.curriculum.papers[1].modules.length
          : 0;
        skipNextAutosaveRef.current = true;
        setCurriculum(serverState.curriculum);
        setPaper2Ready(savedP2Count >= 5);
        setSaveStatus('saved-file');
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(serverState.curriculum));
        } catch {
          // Ignore quota issues
        }
      } else if (serverState && !serverState.exists) {
        const rawLocal = (() => {
          try {
            return localStorage.getItem(STORAGE_KEY);
          } catch {
            return null;
          }
        })();
        if (rawLocal) {
          void saveCurriculumToFile(curriculum, {
            preservePaper2IfEmpty: !paper2Ready,
          }).then((res) => {
            if (active) setSaveStatus(res.ok ? 'saved-file' : 'saved-local');
          });
        }
      }
      fileHydratedRef.current = true;
    });
    return () => {
      active = false;
    };
    // Run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const persistCurriculumNow = useCallback(
    async (dataToSave: CourseCurriculum, isPaper2Ready: boolean) => {
      setSaveStatus('saving');
      let merged = dataToSave;
      if (!isPaper2Ready) {
        try {
          const existingRaw = localStorage.getItem(STORAGE_KEY);
          if (existingRaw) {
            const existing = JSON.parse(existingRaw) as CourseCurriculum;
            if (existing?.papers?.[1] && dataToSave.papers[1]) {
              merged = {
                ...dataToSave,
                papers: dataToSave.papers.map((p, i) => (i === 1 ? existing.papers[1] : p)),
              };
            }
          }
        } catch {
          // Ignore parse issues
        }
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      } catch {
        // Ignore storage quota issues
      }
      const res = await saveCurriculumToFile(merged, {
        preservePaper2IfEmpty: !isPaper2Ready,
      });
      setSaveStatus(res.ok ? 'saved-file' : 'saved-local');
    },
    []
  );

  // Debounced autosave curriculum to local file + localStorage mirror
  const hasMountedCurriculumRef = useRef(false);
  useEffect(() => {
    if (!hasMountedCurriculumRef.current) {
      hasMountedCurriculumRef.current = true;
      return;
    }
    if (skipNextAutosaveRef.current) {
      skipNextAutosaveRef.current = false;
      return;
    }
    if (!fileHydratedRef.current && !hasUserEditedRef.current) {
      return;
    }
    const saveId = window.setTimeout(() => {
      void persistCurriculumNow(curriculum, paper2Ready);
    }, 500);
    return () => window.clearTimeout(saveId);
  }, [curriculum, paper2Ready, persistCurriculumNow]);

  const ensurePaper2Loaded = useCallback(async (): Promise<Module[] | null> => {
    if (paper2Ready && curriculum.papers[1]?.modules.length >= 5) {
      return curriculum.papers[1].modules;
    }
    setPaper2Loading(true);
    try {
      const { PAPER2_MODULES } = await import('./data/paper2Bundle');
      let resolvedModules = PAPER2_MODULES;
      skipNextAutosaveRef.current = true;
      setCurriculum((prev) => {
        if (!prev.papers[1]) return prev;
        if (prev.papers[1].modules.length >= 5) {
          resolvedModules = prev.papers[1].modules;
          return prev;
        }
        return {
          ...prev,
          papers: prev.papers.map((p, i) =>
            i === 1
              ? {
                  ...INITIAL_CURRICULUM.papers[1],
                  modules: PAPER2_MODULES,
                }
              : p
          ),
        };
      });
      setPaper2Ready(true);
      return resolvedModules;
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'Could not load Paper 2.');
      return null;
    } finally {
      setPaper2Loading(false);
    }
  }, [curriculum.papers, paper2Ready]);

  // Smart idle prefetch for the next slide's lazy chunk & diagrams (instant Next clicks)
  const nextSlide = flatSlides[safeIndex + 1]?.slide;
  useEffect(() => {
    if (!nextSlide) return;
    let cancelled = false;
    const prefetch = () => {
      if (cancelled) return;
      switch (nextSlide.kind) {
        case 'code':
          void import('./components/CodeCard');
          break;
        case 'demo':
        case 'tool':
        case 'challenge':
        case 'ship':
        case 'exit':
        case 'note':
        case 'teachback':
        case 'exam':
          void import('./components/SessionSlides');
          break;
        case 'terminal':
        case 'nodegraph':
        case 'turtlesim':
        case 'msgflow':
        case 'urdf':
        case 'fusion':
        case 'lab':
          void import('./components/RosInteractiveSlides');
          break;
        case 'armviz':
        case 'pidsim':
        case 'plannersim':
        case 'moveitviz':
          void import('./components/ManipulatorSlides');
          break;
      }
      if ('diagramId' in nextSlide && nextSlide.diagramId) {
        void import('./components/TheoryDiagrams');
      }
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(prefetch, { timeout: 2000 });
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(id);
      };
    }
    const t = window.setTimeout(prefetch, 600);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [nextSlide]);

  useEffect(() => {
    try {
      localStorage.setItem(LEVEL_STORAGE_KEY, level);
    } catch {
      // Ignore storage quota issues
    }
  }, [level]);

  // Pre-warm Pyodide only when viewing a runnable Python slide (keeps initial load fast)
  const slideNeedsPyodide = useMemo(() => {
    const sl = current?.slide;
    if (!sl) return false;
    if (sl.kind === 'code') return sl.language === 'python' && sl.workspaceMode !== 'ros2';
    if (sl.kind === 'demo') return Boolean(sl.demoCode);
    if (sl.kind === 'challenge') {
      return (sl.starterLanguage ?? 'python') === 'python' && sl.workspaceMode !== 'ros2';
    }
    return false;
  }, [current?.slide]);

  useEffect(() => {
    if (!slideNeedsPyodide) return;
    let cancelled = false;
    const warm = () => {
      if (!cancelled) getPyodideInstance().catch(() => {});
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(warm, { timeout: 2500 });
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(id);
      };
    }
    const t = window.setTimeout(warm, 800);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [slideNeedsPyodide]);

  // Global class timer tick
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Present mode mouse-move timer pill fade
  useEffect(() => {
    if (!presentMode) {
      setTimerVisibleInPresent(true);
      if (fadeTimeoutRef.current) window.clearTimeout(fadeTimeoutRef.current);
      return;
    }

    const scheduleFade = () => {
      setTimerVisibleInPresent(true);
      if (fadeTimeoutRef.current) window.clearTimeout(fadeTimeoutRef.current);
      fadeTimeoutRef.current = window.setTimeout(() => {
        setTimerVisibleInPresent(false);
      }, 3000);
    };

    scheduleFade();
    window.addEventListener('mousemove', scheduleFade);
    window.addEventListener('mousedown', scheduleFade);
    window.addEventListener('touchstart', scheduleFade);
    return () => {
      if (fadeTimeoutRef.current) window.clearTimeout(fadeTimeoutRef.current);
      window.removeEventListener('mousemove', scheduleFade);
      window.removeEventListener('mousedown', scheduleFade);
      window.removeEventListener('touchstart', scheduleFade);
    };
  }, [presentMode]);

  // Reset reveal step when slide changes
  useEffect(() => {
    if (!current) return;
    if (current.slide.kind === 'mindmap') {
      setRevealStep(current.slide.isRecap ? current.slide.branches.length : 1);
    } else if (current.slide.kind === 'theory' || current.slide.kind === 'terminal') {
      setRevealStep(1);
    } else {
      setRevealStep(0);
    }
  }, [current?.slide.id]);

  const enterPresentMode = useCallback(() => {
    setEditMode(false);
    setPresentMode(true);
    if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }, []);

  const exitPresentMode = useCallback(() => {
    setPresentMode(false);
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement && presentMode) {
        setPresentMode(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, [presentMode]);

  const handleToggleTimerRun = useCallback(() => {
    setTimerRunning((prev) => {
      const next = !prev;
      if (next && !presentMode) {
        enterPresentMode();
      }
      return next;
    });
  }, [presentMode, enterPresentMode]);

  const goNext = useCallback(() => {
    if (!current) return;
    if (!editMode) {
      const maxSteps = getStepCountForSlide(current.slide, level);
      if (maxSteps > 0 && revealStep < maxSteps) {
        setRevealStep((s) => s + 1);
        return;
      }
    }
    setCurrentIndex((i) => Math.min(i + 1, flatSlides.length - 1));
  }, [current, editMode, revealStep, flatSlides.length, level]);

  const goPrev = useCallback(() => {
    if (!current) return;
    if (!editMode) {
      const minStep =
        current.slide.kind === 'mindmap' ||
        current.slide.kind === 'theory' ||
        current.slide.kind === 'terminal'
          ? 1
          : 0;
      if (
        (current.slide.kind !== 'mindmap' || !current.slide.isRecap) &&
        revealStep > minStep
      ) {
        setRevealStep((s) => s - 1);
        return;
      }
    }
    setCurrentIndex((i) => Math.max(i - 1, 0));
  }, [current, editMode, revealStep]);

  // Global keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (document.activeElement?.tagName ?? '').toLowerCase();
      if (tag === 'textarea' || tag === 'input' || tag === 'select') return;

      if (e.key === 'Escape' && presentMode) {
        e.preventDefault();
        exitPresentMode();
        return;
      }

      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setNotesOpen((v) => !v);
        return;
      }

      if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        setLevel((prev) =>
          prev === 'foundation' ? 'core' : prev === 'core' ? 'stretch' : 'foundation'
        );
        return;
      }

      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [presentMode, exitPresentMode, goNext, goPrev]);

  // Curriculum mutators
  const updateSlide = useCallback(
    (slideId: string, patch: Partial<Slide>) => {
      hasUserEditedRef.current = true;
      setCurriculum((prev) => ({
        ...prev,
        papers: prev.papers.map((p) => ({
          ...p,
          modules: p.modules.map((m) => ({
            ...m,
            sessions: m.sessions.map((s) => ({
              ...s,
              slides: s.slides.map((sl) =>
                sl.id === slideId ? ({ ...sl, ...patch } as Slide) : sl
              ),
            })),
          })),
        })),
      }));
    },
    []
  );

  const handleAddModule = () => {
    const nextNum = activePaper.modules.length + 1;
    const newSlide = createSlideTemplate('mindmap');
    const newMod: Module = {
      id: `m-${Date.now()}`,
      code: `M${nextNum}`,
      title: `New Module ${nextNum}`,
      sessionCountLabel: '1 Session',
      isDraft: true,
      sessions: [
        {
          id: `s-${Date.now()}`,
          number: 1,
          title: 'New Session',
          durationHours: 2,
          slides: [newSlide],
        },
      ],
    };
    setCurriculum((prev) => ({
      ...prev,
      papers: prev.papers.map((p, i) =>
        i === activePaperIndex ? { ...p, modules: [...p.modules, newMod] } : p
      ),
    }));
  };

  const handleDeleteModule = (modId: string) => {
    setCurriculum((prev) => ({
      ...prev,
      papers: prev.papers.map((p, i) =>
        i === activePaperIndex
          ? { ...p, modules: p.modules.filter((m) => m.id !== modId) }
          : p
      ),
    }));
    setCurrentIndex(0);
  };

  const handleReorderModules = (fromIdx: number, toIdx: number) => {
    setCurriculum((prev) => ({
      ...prev,
      papers: prev.papers.map((p, i) => {
        if (i !== activePaperIndex) return p;
        const copy = [...p.modules];
        const [moved] = copy.splice(fromIdx, 1);
        copy.splice(toIdx, 0, moved);
        return { ...p, modules: copy };
      }),
    }));
  };

  const handleAddSession = (modId: string) => {
    const newSlide = createSlideTemplate('demo');
    setCurriculum((prev) => ({
      ...prev,
      papers: prev.papers.map((p, i) =>
        i !== activePaperIndex
          ? p
          : {
              ...p,
              modules: p.modules.map((m) =>
                m.id !== modId
                  ? m
                  : {
                      ...m,
                      sessions: [
                        ...m.sessions,
                        {
                          id: `s-${Date.now()}`,
                          number: m.sessions.length + 1,
                          title: 'New Session',
                          durationHours: 2,
                          slides: [newSlide],
                        },
                      ],
                    }
              ),
            }
      ),
    }));
  };

  const handleDeleteSession = (modId: string, sessId: string) => {
    setCurriculum((prev) => ({
      ...prev,
      papers: prev.papers.map((p, i) =>
        i !== activePaperIndex
          ? p
          : {
              ...p,
              modules: p.modules.map((m) =>
                m.id !== modId
                  ? m
                  : { ...m, sessions: m.sessions.filter((s) => s.id !== sessId) }
              ),
            }
      ),
    }));
    setCurrentIndex(0);
  };

  const handleReorderSessions = (modId: string, fromIdx: number, toIdx: number) => {
    setCurriculum((prev) => ({
      ...prev,
      papers: prev.papers.map((p, i) =>
        i !== activePaperIndex
          ? p
          : {
              ...p,
              modules: p.modules.map((m) => {
                if (m.id !== modId) return m;
                const copy = [...m.sessions];
                const [moved] = copy.splice(fromIdx, 1);
                copy.splice(toIdx, 0, moved);
                return { ...m, sessions: copy };
              }),
            }
      ),
    }));
  };

  const handleAddSlide = (modId: string, sessId: string, kind: Slide['kind']) => {
    const slide = createSlideTemplate(kind);
    setCurriculum((prev) => ({
      ...prev,
      papers: prev.papers.map((p, i) =>
        i !== activePaperIndex
          ? p
          : {
              ...p,
              modules: p.modules.map((m) =>
                m.id !== modId
                  ? m
                  : {
                      ...m,
                      sessions: m.sessions.map((s) =>
                        s.id !== sessId ? s : { ...s, slides: [...s.slides, slide] }
                      ),
                    }
              ),
            }
      ),
    }));
  };

  const handleDuplicateSlide = (modId: string, sessId: string, slideId: string) => {
    setCurriculum((prev) => ({
      ...prev,
      papers: prev.papers.map((p, i) =>
        i !== activePaperIndex
          ? p
          : {
              ...p,
              modules: p.modules.map((m) =>
                m.id !== modId
                  ? m
                  : {
                      ...m,
                      sessions: m.sessions.map((s) => {
                        if (s.id !== sessId) return s;
                        const idx = s.slides.findIndex((sl) => sl.id === slideId);
                        if (idx === -1) return s;
                        const clone: Slide = {
                          ...JSON.parse(JSON.stringify(s.slides[idx])),
                          id: `sl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                          title: `${s.slides[idx].title} (Copy)`,
                        };
                        const copy = [...s.slides];
                        copy.splice(idx + 1, 0, clone);
                        return { ...s, slides: copy };
                      }),
                    }
              ),
            }
      ),
    }));
  };

  const handleDeleteSlide = (modId: string, sessId: string, slideId: string) => {
    setCurriculum((prev) => ({
      ...prev,
      papers: prev.papers.map((p, i) =>
        i !== activePaperIndex
          ? p
          : {
              ...p,
              modules: p.modules.map((m) =>
                m.id !== modId
                  ? m
                  : {
                      ...m,
                      sessions: m.sessions.map((s) =>
                        s.id !== sessId
                          ? s
                          : { ...s, slides: s.slides.filter((sl) => sl.id !== slideId) }
                      ),
                    }
              ),
            }
      ),
    }));
    setCurrentIndex((idx) => Math.max(0, idx - 1));
  };

  const handleReorderSlides = (
    modId: string,
    sessId: string,
    fromIdx: number,
    toIdx: number
  ) => {
    setCurriculum((prev) => ({
      ...prev,
      papers: prev.papers.map((p, i) =>
        i !== activePaperIndex
          ? p
          : {
              ...p,
              modules: p.modules.map((m) =>
                m.id !== modId
                  ? m
                  : {
                      ...m,
                      sessions: m.sessions.map((s) => {
                        if (s.id !== sessId) return s;
                        const copy = [...s.slides];
                        const [moved] = copy.splice(fromIdx, 1);
                        copy.splice(toIdx, 0, moved);
                        return { ...s, slides: copy };
                      }),
                    }
              ),
            }
      ),
    }));
  };

  const handleExportJson = async () => {
    let exportData = curriculum;
    if (!paper2Ready && curriculum.papers[1]) {
      const mods = await ensurePaper2Loaded();
      if (mods) {
        exportData = {
          ...curriculum,
          papers: curriculum.papers.map((p, i) =>
            i === 1 ? { ...INITIAL_CURRICULUM.papers[1], modules: mods } : p
          ),
        };
      }
    }
    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'robopy-curriculum.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError('');
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as CourseCurriculum;
      if (!parsed || !Array.isArray(parsed.papers) || parsed.papers.length === 0) {
        throw new Error('Invalid curriculum JSON format.');
      }
      hasUserEditedRef.current = true;
      setCurriculum(parsed);
      setPaper2Ready(Boolean(parsed.papers[1]?.modules?.length));
      setCurrentIndex(0);
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'Could not import JSON file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleConfirmReset = async () => {
    localStorage.removeItem(STORAGE_KEY);
    await clearCurriculumFile();
    try {
      const { PAPER2_MODULES } = await import('./data/paper2Bundle');
      skipNextAutosaveRef.current = true;
      setCurriculum({
        ...INITIAL_CURRICULUM,
        papers: INITIAL_CURRICULUM.papers.map((p, i) =>
          i === 1 ? { ...p, modules: PAPER2_MODULES } : p
        ),
      });
      setPaper2Ready(true);
    } catch {
      skipNextAutosaveRef.current = true;
      setCurriculum(INITIAL_CURRICULUM);
      setPaper2Ready(false);
    }
    setSaveStatus('idle');
    setCurrentIndex(0);
    setResetConfirmOpen(false);
  };

  const handleDownloadModulePpt = useCallback(
    async (mod: Module) => {
      if (downloadingPptId !== null) return;
      setImportError('');
      setDownloadingPptId(mod.id);
      try {
        const { exportModuleToPpt } = await import('./utils/pptExporter');
        await exportModuleToPpt(mod, { paperTitle: activePaper.title, level });
      } catch (err) {
        setImportError(err instanceof Error ? err.message : 'Could not generate PPT file.');
      } finally {
        setDownloadingPptId(null);
      }
    },
    [activePaper.title, downloadingPptId, level]
  );

  const handleDownloadSessionPpt = useCallback(
    async (mod: Module, sess: Session) => {
      if (downloadingPptId !== null) return;
      setImportError('');
      setDownloadingPptId(sess.id);
      try {
        const { exportSessionToPpt } = await import('./utils/pptExporter');
        await exportSessionToPpt(mod, sess, { paperTitle: activePaper.title, level });
      } catch (err) {
        setImportError(err instanceof Error ? err.message : 'Could not generate PPT file.');
      } finally {
        setDownloadingPptId(null);
      }
    },
    [activePaper.title, downloadingPptId, level]
  );

  const renderSlideContent = (slide: Slide) => {
    const onPatch = (patch: Partial<Slide>) => updateSlide(slide.id, patch);

    switch (slide.kind) {
      case 'mindmap':
        return (
          <MindMapSlideView
            slide={slide}
            revealedCount={revealStep}
            editMode={editMode}
            onRevealNext={() =>
              setRevealStep((s) => Math.min(s + 1, slide.branches.length))
            }
            onRevealAll={() => setRevealStep(slide.branches.length)}
            onUpdateSlide={onPatch}
          />
        );
      case 'demo':
        return <DemoSlideView slide={slide} editMode={editMode} onUpdateSlide={onPatch} />;
      case 'tool':
        return <ToolSlideView slide={slide} editMode={editMode} onUpdateSlide={onPatch} />;
      case 'code':
        return (
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-lg font-medium text-[#54575F]">Build-along</p>
              <EditableText
                as="h1"
                value={slide.title}
                editMode={editMode}
                onChange={(title) => onPatch({ title })}
                className="mt-1 text-[52px] md:text-[68px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
              />
            </div>
            <CodeCard
              slideId={slide.id}
              language={slide.language}
              workspaceMode={slide.workspaceMode}
              initialCode={slide.code}
              tryThis={slide.tryThis}
              stretchTip={slide.stretchTip}
              level={level}
              expectedOutput={slide.expectedOutput}
              presetInputs={slide.presetInputs}
              packages={slide.packages}
              seedFiles={slide.seedFiles}
              editMode={editMode}
              onChangeCode={(code) => onPatch({ code })}
              onChangeTryThis={(tryThis) => onPatch({ tryThis })}
              onChangeStretchTip={(stretchTip) => onPatch({ stretchTip })}
              onChangeExpectedOutput={(expectedOutput) => onPatch({ expectedOutput })}
              onChangeLanguage={(language) => onPatch({ language })}
            />
          </div>
        );
      case 'theory':
        return (
          <TheoryCard
            slide={slide}
            level={level}
            revealStep={revealStep}
            editMode={editMode}
            onAdvanceReveal={() =>
              setRevealStep((s) => Math.min(s + 1, getTheoryMaxSteps(slide, level)))
            }
            onUpdateSlide={onPatch}
          />
        );
      case 'challenge':
        return (
          <ChallengeSlideView
            slide={slide}
            level={level}
            revealStep={revealStep}
            editMode={editMode}
            onUpdateSlide={onPatch}
          />
        );
      case 'ship':
        return <ShipSlideView slide={slide} editMode={editMode} onUpdateSlide={onPatch} />;
      case 'exit':
        return (
          <ExitTicketSlideView
            slide={slide}
            revealStep={revealStep}
            editMode={editMode}
            onAdvanceReveal={() => setRevealStep(1)}
            onUpdateSlide={onPatch}
          />
        );
      case 'note':
        return <NoteSlideView slide={slide} editMode={editMode} onUpdateSlide={onPatch} />;
      case 'teachback':
        return <TeachbackSlideView slide={slide} editMode={editMode} onUpdateSlide={onPatch} />;
      case 'exam':
        return <ExamSlideView slide={slide} editMode={editMode} onUpdateSlide={onPatch} />;
      case 'terminal':
        return (
          <TerminalReplayView
            slide={slide}
            revealStep={revealStep}
            editMode={editMode}
            onAdvanceReveal={() =>
              setRevealStep((s) => Math.min(s + 1, slide.steps.length))
            }
            onResetReveal={() => setRevealStep(1)}
            onUpdateSlide={onPatch}
          />
        );
      case 'nodegraph':
        return (
          <LiveNodeGraphView slide={slide} editMode={editMode} onUpdateSlide={onPatch} />
        );
      case 'turtlesim':
        return (
          <MiniTurtleSimView slide={slide} editMode={editMode} onUpdateSlide={onPatch} />
        );
      case 'msgflow':
        return (
          <MessageFlowView
            slide={slide}
            revealStep={revealStep}
            editMode={editMode}
            onAdvanceReveal={() =>
              setRevealStep((s) => Math.min(s + 1, Math.max(0, slide.steps.length - 1)))
            }
            onResetReveal={() => setRevealStep(0)}
            onUpdateSlide={onPatch}
          />
        );
      case 'urdf':
        return (
          <UrdfTfVisualiserView slide={slide} editMode={editMode} onUpdateSlide={onPatch} />
        );
      case 'fusion':
        return (
          <FusionStepCardView slide={slide} editMode={editMode} onUpdateSlide={onPatch} />
        );
      case 'lab':
        return (
          <LabSafetySlideView slide={slide} editMode={editMode} onUpdateSlide={onPatch} />
        );
      case 'armviz':
        return (
          <ArmKinematicsView slide={slide} editMode={editMode} onUpdateSlide={onPatch} />
        );
      case 'pidsim':
        return (
          <PidSimulatorView slide={slide} editMode={editMode} onUpdateSlide={onPatch} />
        );
      case 'plannersim':
        return (
          <Planner2DView slide={slide} editMode={editMode} onUpdateSlide={onPatch} />
        );
      case 'moveitviz':
        return (
          <MoveItDebugView slide={slide} editMode={editMode} onUpdateSlide={onPatch} />
        );
    }
  };

  if (!current && !paper2Loading) return null;

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#E4E5E7] text-[#262626]">
      {/* Collapsible Sidebar (hidden completely in Present mode) */}
      {!presentMode && sidebarOpen && (
        <ClassSidebar
          papers={curriculum.papers}
          activePaperId={activePaper.id}
          paper={activePaper}
          activeModuleId={current?.module.id ?? ''}
          activeSessionId={current?.session.id ?? ''}
          activeSlideId={current?.slide.id ?? ''}
          editMode={editMode}
          onSelectPaper={(paperId) => {
            if (paperId === 'paper-2' && !paper2Ready) {
              setActivePaperId(paperId);
              setCurrentIndex(0);
              void ensurePaper2Loaded();
              return;
            }
            setActivePaperId(paperId);
            setCurrentIndex(0);
          }}
          onSelectSlide={(_m, _s, slideId) => {
            const idx = flatSlides.findIndex((item) => item.slide.id === slideId);
            if (idx !== -1) setCurrentIndex(idx);
          }}
          onCollapse={() => setSidebarOpen(false)}
          onAddModule={handleAddModule}
          onDeleteModule={handleDeleteModule}
          onReorderModules={handleReorderModules}
          onAddSession={handleAddSession}
          onDeleteSession={handleDeleteSession}
          onReorderSessions={handleReorderSessions}
          onAddSlide={handleAddSlide}
          onDuplicateSlide={handleDuplicateSlide}
          onDeleteSlide={handleDeleteSlide}
          onReorderSlides={handleReorderSlides}
          downloadingPptId={downloadingPptId}
          onDownloadModulePpt={(mod) => void handleDownloadModulePpt(mod)}
          onDownloadSessionPpt={(mod, sess) => void handleDownloadSessionPpt(mod, sess)}
        />
      )}

      <div className="relative flex min-w-0 flex-1 flex-col">
        {/* Top Bar (Browse/Edit mode) OR Floating Centered Timer Pill (Present mode) */}
        {presentMode ? (
          <div className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center">
            <div className="pointer-events-auto">
              <GlobalTimerPill
                activeBlock={current?.slide.block ?? 'mindmap'}
                secondsLeft={timerSecondsLeft}
                running={timerRunning}
                lengthMinutes={timerLengthMinutes}
                visible={timerVisibleInPresent}
                onToggleRun={handleToggleTimerRun}
                onReset={() => {
                  setTimerRunning(false);
                  setTimerSecondsLeft(timerLengthMinutes * 60);
                }}
                onChangeLengthMinutes={(mins) => {
                  setTimerLengthMinutes(mins);
                  setTimerRunning(false);
                  setTimerSecondsLeft(mins * 60);
                }}
              />
            </div>
          </div>
        ) : (
          <header className="frosted-chrome z-30 flex flex-wrap items-center justify-between gap-4 border-b border-[#D1D3D6] px-5 py-2.5">
            {/* Left: Sidebar Toggle + App Title */}
            <div className="flex items-center gap-3 shrink-0">
              {!sidebarOpen && (
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  aria-label="Open course sidebar"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D1D3D6] bg-[#EFF0F2] px-3.5 py-1.5 text-sm font-medium text-[#262626] hover:border-[#9EA3A8] cursor-pointer"
                >
                  <PanelLeftOpen className="h-4 w-4" />
                  <span>Modules</span>
                </button>
              )}
              <span className="text-base font-semibold tracking-tight text-[#262626] whitespace-nowrap">
                {activePaper.title}
              </span>
            </div>

            {/* Center: Single Global Timer Pill */}
            <GlobalTimerPill
              activeBlock={current?.slide.block ?? 'mindmap'}
              secondsLeft={timerSecondsLeft}
              running={timerRunning}
              lengthMinutes={timerLengthMinutes}
              visible={true}
              onToggleRun={handleToggleTimerRun}
              onReset={() => {
                setTimerRunning(false);
                setTimerSecondsLeft(timerLengthMinutes * 60);
              }}
              onChangeLengthMinutes={(mins) => {
                setTimerLengthMinutes(mins);
                setTimerRunning(false);
                setTimerSecondsLeft(mins * 60);
              }}
            />

            {/* Right: Level Segmented Selector, Edit Toggle, Notes Toggle, Present CTA */}
            <div className="flex items-center gap-2 shrink-0">
              {!editMode && (
                <div
                  role="group"
                  aria-label="Teaching depth level"
                  className="hidden md:inline-flex items-center rounded-full border border-[#D1D3D6] bg-[#EFF0F2] p-0.5"
                >
                  {(
                    [
                      { id: 'foundation', label: 'Foundation' },
                      { id: 'core', label: 'Core' },
                      { id: 'stretch', label: 'Stretch ★' },
                    ] as const
                  ).map((item) => {
                    const active = level === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setLevel(item.id)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#262626] text-[#EAEBEC]'
                            : 'text-[#54575F] hover:text-[#262626]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {editMode && (
                <>
                  <button
                    type="button"
                    onClick={() => void persistCurriculumNow(curriculum, paper2Ready)}
                    title="Save edits to file now"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D1D3D6] bg-[#EFF0F2] hover:bg-[#E4E5E7] px-3.5 py-1.5 text-xs font-semibold text-[#262626] cursor-pointer"
                  >
                    <Save className="h-3.5 w-3.5 text-[#F2541B]" />
                    <span>
                      {saveStatus === 'saving'
                        ? 'Saving...'
                        : saveStatus === 'saved-file'
                          ? 'Saved'
                          : saveStatus === 'saved-local'
                            ? 'Saved locally'
                            : 'Save'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleExportJson}
                    title="Export curriculum JSON"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D1D3D6] bg-[#EFF0F2] hover:bg-[#E4E5E7] px-3.5 py-1.5 text-xs font-semibold text-[#262626] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    title="Import curriculum JSON"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D1D3D6] bg-[#EFF0F2] hover:bg-[#E4E5E7] px-3.5 py-1.5 text-xs font-semibold text-[#262626] cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Import</span>
                  </button>
                  <input
                    ref={importInputRef}
                    type="file"
                    accept="application/json"
                    onChange={(e) => void handleImportJson(e)}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => setResetConfirmOpen(true)}
                    title="Reset to original curriculum"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D1D3D6] bg-[#EFF0F2] hover:bg-[#FEE2E2] hover:text-[#B91C1C] px-3.5 py-1.5 text-xs font-semibold text-[#54575F] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setEditMode((v) => !v)}
                aria-pressed={editMode}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                  editMode
                    ? 'border-[#F2541B] bg-[#F2541B] text-[#EAEBEC]'
                    : 'border-[#D1D3D6] bg-[#EFF0F2] text-[#262626] hover:border-[#9EA3A8]'
                }`}
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>{editMode ? 'Editing' : 'Edit'}</span>
              </button>

              <button
                type="button"
                onClick={() => setNotesOpen((v) => !v)}
                aria-pressed={notesOpen}
                title="Presenter notes (N)"
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  notesOpen
                    ? 'border-[#262626] bg-[#262626] text-[#EAEBEC]'
                    : 'border-[#D1D3D6] bg-[#EFF0F2] text-[#262626] hover:border-[#9EA3A8]'
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Notes</span>
              </button>

              <button
                type="button"
                onClick={enterPresentMode}
                className="inline-flex items-center gap-2 rounded-full bg-[#262626] hover:bg-[#1C1C1E] px-5 py-1.5 text-sm font-semibold text-[#EAEBEC] transition-colors cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Present</span>
              </button>
            </div>
          </header>
        )}

        {importError && !presentMode && (
          <div className="bg-[#FEE2E2] px-6 py-2 text-sm font-medium text-[#7F1D1D]">
            {importError}
          </div>
        )}

        {/* Vertically Centered Spacious Slide Stage */}
        <main className="flex-1 overflow-y-auto px-6 py-10 md:px-14 md:py-12">
          <div className="mx-auto flex min-h-full w-full max-w-[1100px] flex-col justify-center">
            {current ? (
              <div key={current.slide.id} className="animate-slide-enter flex flex-col gap-6">
                {!presentMode && (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-base font-medium text-[#54575F]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-semibold text-[#262626]">
                        {current.module.code}
                      </span>
                      <span>{current.module.title}</span>
                      {current.module.isDraft && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Draft</span>
                        </>
                      )}
                      <span aria-hidden="true">/</span>
                      <span>
                        S{current.session.number}: {current.session.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      {!sidebarOpen && (
                        <button
                          type="button"
                          onClick={() => void handleDownloadModulePpt(current.module)}
                          disabled={downloadingPptId !== null}
                          title={`Download ${current.module.code} as PowerPoint (.pptx)`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#D1D3D6] bg-[#EFF0F2] hover:bg-[#DCDDDF] px-3 py-1 text-xs font-semibold text-[#262626] disabled:opacity-50 transition-colors cursor-pointer"
                        >
                          <Download className="h-3.5 w-3.5 text-[#F2541B]" />
                          <span>
                            {downloadingPptId === current.module.id
                              ? 'Building PPT...'
                              : `Download ${current.module.code} PPT`}
                          </span>
                        </button>
                      )}
                      {current.module.sourceCredit && (
                        <span className="text-xs font-medium text-[#9EA3A8]">
                          {current.module.sourceCredit}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <Suspense fallback={<SlideLoadingFallback />}>
                  {renderSlideContent(current.slide)}
                </Suspense>

                {(editMode || Boolean(current.slide.embeds?.length)) && (
                  <Suspense fallback={null}>
                    <SlideEmbedsPanel
                      embeds={current.slide.embeds}
                      editMode={editMode}
                      onChangeEmbeds={(embeds) => {
                        hasUserEditedRef.current = true;
                        updateSlide(current.slide.id, { embeds });
                      }}
                    />
                  </Suspense>
                )}
              </div>
            ) : (
              <SlideLoadingFallback />
            )}
          </div>
        </main>

        {/* Bottom Browse Controls (Hidden in Present mode—audiences never see slide counts or previews!) */}
        {!presentMode && (
          <footer className="frosted-chrome flex items-center justify-between border-t border-[#D1D3D6] px-6 py-3">
            <button
              type="button"
              onClick={goPrev}
              disabled={safeIndex === 0 && revealStep <= 1}
              className="inline-flex items-center gap-2 rounded-full border border-[#D1D3D6] bg-[#EFF0F2] hover:bg-[#E4E5E7] disabled:opacity-40 px-5 py-2 text-sm font-semibold text-[#262626] transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <span className="text-sm font-medium text-[#54575F] tabular-nums">
              Slide {safeIndex + 1} of {flatSlides.length}
            </span>

            <button
              type="button"
              onClick={goNext}
              disabled={
                !current ||
                (safeIndex === flatSlides.length - 1 &&
                  revealStep >= getStepCountForSlide(current.slide, level))
              }
              className="inline-flex items-center gap-2 rounded-full bg-[#262626] hover:bg-[#1C1C1E] disabled:opacity-40 px-6 py-2 text-sm font-semibold text-[#EAEBEC] transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <span>Next</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </footer>
        )}

        {/* Present Mode subtle corner controls (Prev, Next, Esc) on mouse move */}
        {presentMode && timerVisibleInPresent && (
          <div className="fixed bottom-5 right-5 z-40 flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              disabled={safeIndex === 0 && revealStep <= 1}
              aria-label="Previous slide"
              className="frosted-chrome inline-flex items-center gap-1 rounded-full border border-[#D1D3D6] px-3 py-1.5 text-xs font-semibold text-[#54575F] hover:text-[#262626] disabled:opacity-40 transition-opacity cursor-pointer disabled:cursor-not-allowed"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={
                !current ||
                (safeIndex === flatSlides.length - 1 &&
                  revealStep >= getStepCountForSlide(current.slide, level))
              }
              aria-label="Next slide"
              className="inline-flex items-center gap-1 rounded-full bg-[#262626] hover:bg-[#1C1C1E] px-3 py-1.5 text-xs font-semibold text-[#EAEBEC] disabled:opacity-40 transition-opacity cursor-pointer disabled:cursor-not-allowed"
            >
              <span>Next</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={exitPresentMode}
              aria-label="Exit present mode"
              className="frosted-chrome inline-flex items-center gap-1.5 rounded-full border border-[#D1D3D6] px-3 py-1.5 text-xs font-semibold text-[#54575F] hover:text-[#262626] transition-opacity cursor-pointer"
            >
              <Minimize2 className="h-3.5 w-3.5" />
              <span>Esc</span>
            </button>
          </div>
        )}

        {/* Separate Presenter Notes Popover (toggled via N key or Notes button) */}
        {notesOpen && (
          <aside
            aria-label="Presenter Notes"
            className="frosted-chrome fixed bottom-16 right-6 z-50 w-full max-w-md rounded-[24px] border border-[#D1D3D6] p-6 shadow-[0_24px_60px_-14px_rgba(38,38,38,0.22)]"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-[#262626]">
                Presenter Notes (N)
              </span>
              <button
                type="button"
                onClick={() => setNotesOpen(false)}
                aria-label="Close presenter notes"
                className="rounded-full p-1.5 text-[#54575F] hover:bg-[#E4E5E7] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wide text-[#F2541B]">
                  Say
                </span>
                <EditableText
                  value={current?.slide.presenterNotes.say ?? ''}
                  editMode={editMode && Boolean(current)}
                  multiline
                  onChange={(say) => {
                    if (!current) return;
                    updateSlide(current.slide.id, {
                      presenterNotes: { ...current.slide.presenterNotes, say },
                    });
                  }}
                  className="mt-1 text-base leading-relaxed text-[#262626]"
                />
              </div>

              <div className="border-t border-[#D1D3D6] pt-3">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#54575F]">
                  Ask
                </span>
                <EditableText
                  value={current?.slide.presenterNotes.ask ?? ''}
                  editMode={editMode && Boolean(current)}
                  multiline
                  onChange={(ask) => {
                    if (!current) return;
                    updateSlide(current.slide.id, {
                      presenterNotes: { ...current.slide.presenterNotes, ask },
                    });
                  }}
                  className="mt-1 text-base font-medium leading-relaxed text-[#262626]"
                />
              </div>
            </div>
          </aside>
        )}

        {/* In-page Confirmation Dialog for Reset to Original */}
        {resetConfirmOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#262626]/35 p-4 backdrop-blur-sm"
            onClick={() => setResetConfirmOpen(false)}
          >
            <div
              className="apple-card w-full max-w-md p-7 flex flex-col gap-5"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Reset curriculum confirmation"
            >
              <h2 className="text-2xl font-semibold text-[#262626]">
                Reset to original?
              </h2>
              <p className="text-base text-[#54575F]">
                This removes your local edits and restores the default Paper 1 deck. Export a backup JSON first if you want to keep changes.
              </p>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setResetConfirmOpen(false)}
                  className="rounded-full bg-[#E4E5E7] px-5 py-2.5 text-sm font-semibold text-[#262626] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="rounded-full bg-[#F2541B] hover:bg-[#D94612] px-6 py-2.5 text-sm font-semibold text-[#EAEBEC] cursor-pointer"
                >
                  Reset Deck
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
