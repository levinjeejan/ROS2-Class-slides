export type ClassBlock =
  | 'mindmap'
  | 'demo'
  | 'tool'
  | 'build'
  | 'theory'
  | 'challenge'
  | 'ship'
  | 'exit'
  | 'note'
  | 'capstone';

export type TeachingLevel = 'foundation' | 'core' | 'stretch';

export type CodeLanguage =
  | 'python'
  | 'bash'
  | 'powershell'
  | 'cpp'
  | 'xml'
  | 'yaml'
  | 'cmake';

export interface ImageAsset {
  type?: 'image' | 'video' | 'link';
  url: string;
  alt: string;
  credit: string;
  sourcePage: string;
  fit?: 'cover' | 'contain';
}

export interface SlideEmbedItem {
  id: string;
  type: 'link' | 'image' | 'video';
  url: string;
  title: string;
  description?: string;
  credit?: string;
  fit?: 'cover' | 'contain';
}

export type TheoryDiagramId =
  | 'python-vs-cpp'
  | 'variable-box'
  | 'dict-spec'
  | 'data-structures'
  | 'string-beads'
  | 'operators-map'
  | 'flow-fork'
  | 'loop-track'
  | 'for-houses'
  | 'nested-grid'
  | 'loop-controls'
  | 'assert-guard'
  | 'egg-tray-array'
  | 'lidar-sectors'
  | 'vector-math'
  | 'polar-cartesian'
  | 'function-recipe'
  | 'args-pizza'
  | 'lambda-note'
  | 'module-toolbox'
  | 'class-blueprint'
  | 'self-nametag'
  | 'instance-vs-class'
  | 'inheritance-tree'
  | 'polymorphism-remote'
  | 'try-safety-net'
  | 'with-file'
  | 'generator-conveyor'
  | 'any-all-check'
  | 'zlib-vacuum'
  | 'numpy-reshape'
  | 'dataframe-table'
  | 'plot-anatomy'
  | 'advanced-charts'
  | 'timeseries-resample'
  // Paper 2 · ROS 2 Modules 1–4 diagrams (Notes by Levin Jeejan)
  | 'ros-vs-ros2'
  | 'ros-layers'
  | 'dds-discovery'
  | 'ros-workspace'
  | 'colcon-build-flow'
  | 'ros-cli-map'
  | 'rclpy-spin-loop'
  | 'pubsub-topic'
  | 'service-client'
  | 'action-feedback'
  | 'custom-interface-build'
  | 'param-yaml'
  | 'qos-policies'
  | 'lifecycle-states'
  | 'launch-file-tree'
  | 'fusion-z-up'
  | 'sketch-constraints'
  | 'fusion-3d-ops'
  | 'components-vs-bodies'
  | 'fusion-joints-urdf'
  | 'parametric-fx'
  | 'stl-meter-scale'
  | 'urdf-sandwich'
  | 'urdf-tags'
  | 'xacro-macros'
  | 'tf2-rep105'
  | 'gazebo-bridge-clock'
  | 'sdf-sensors'
  | 'ros2-control-loop'
  | 'diff-drive-stamped'
  // Paper 2 · ROS 2 Module 5 diagrams (Manipulators & Motion Planning)
  | 'fk-2link'
  | 'dh-standard'
  | 'ik-branches'
  | 'jacobian-singularity'
  | 'euler-vs-newton'
  | 'pid-thermostat'
  | 'traj-scaling'
  | 'rrt-vs-prm'
  | 'moveit-pipeline';

export interface MindMapBranch {
  id: string;
  label: string; // 2 to 3 words
  sessionTag?: string;
}

export interface ExamQuestion {
  id: string;
  moduleTag: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PresenterNotes {
  say: string;
  ask: string;
}

export interface BaseSlide {
  id: string;
  block: ClassBlock;
  title: string;
  subtitle?: string;
  presenterNotes: PresenterNotes;
  image?: ImageAsset;
  embeds?: SlideEmbedItem[];
  allowsMediaSlot?: boolean;
  isDraft?: boolean;
}

export interface MindMapSlide extends BaseSlide {
  kind: 'mindmap';
  isRecap: boolean;
  centerLabel: string;
  branches: MindMapBranch[];
}

export interface DemoSlide extends BaseSlide {
  kind: 'demo';
  promptLine: string;
  question: string;
  demoCode?: string;
  demoOutput?: string;
  packages?: ('numpy' | 'pandas' | 'matplotlib')[];
  seedFiles?: Record<string, string>;
}

export interface ToolSlide extends BaseSlide {
  kind: 'tool';
  toolName: string;
  whatItIs: string;
  whyUsed: string;
  distroBadge?: string;
  diagramId?: TheoryDiagramId;
}

export interface CodeSlide extends BaseSlide {
  kind: 'code';
  language: CodeLanguage;
  code: string;
  tryThis: string;
  stretchTip?: string;
  expectedOutput?: string;
  presetInputs?: string[];
  packages?: ('numpy' | 'pandas' | 'matplotlib')[];
  seedFiles?: Record<string, string>;
  workspaceMode?: 'ros2';
}

export interface TheorySlide extends BaseSlide {
  kind: 'theory';
  inPlainWords: string;
  thinkOfItLike: string;
  robotExample: string;
  watchOut: string;
  stretchNote?: string;
  diagramId?: TheoryDiagramId;
}

export interface ChallengeSlide extends BaseSlide {
  kind: 'challenge';
  task: string;
  pairGoal: string;
  hint: string;
  modelSolution: string;
  stretchTip?: string;
  starterCode?: string;
  starterLanguage?: CodeLanguage;
  workspaceMode?: 'ros2';
  presetInputs?: string[];
  packages?: ('numpy' | 'pandas' | 'matplotlib')[];
  seedFiles?: Record<string, string>;
}

export interface ShipSlide extends BaseSlide {
  kind: 'ship';
  commitMessage: string;
  readmeLine: string;
  recordingTip: string;
  linkedinDraft: string;
}

export interface ExitTicketSlide extends BaseSlide {
  kind: 'exit';
  question: string;
  answer: string;
}

export interface NoteSlide extends BaseSlide {
  kind: 'note';
  category: 'AI angle' | 'Homework';
  lines: string[];
}

export interface TeachbackSlide extends BaseSlide {
  kind: 'teachback';
  durationMinutes: number;
  steps: string[];
  rubric: string[];
}

export interface ExamSlide extends BaseSlide {
  kind: 'exam';
  questions: ExamQuestion[];
}

export interface TerminalStep {
  id: string;
  command: string;
  output: string;
  plainMeaning: string;
}

export interface TerminalReplaySlide extends BaseSlide {
  kind: 'terminal';
  steps: TerminalStep[];
  note?: string;
}

export interface GraphNodeItem {
  id: string;
  name: string;
  subtitle?: string;
  x: number; // 0..100 percent
  y: number; // 0..100 percent
}

export interface GraphEdgeItem {
  id: string;
  from: string;
  to: string;
  channel: string;
  kind: 'topic' | 'service' | 'action';
}

export interface NodeGraphSlide extends BaseSlide {
  kind: 'nodegraph';
  nodes: GraphNodeItem[];
  edges: GraphEdgeItem[];
  caption: string;
}

export interface TurtleSimSlide extends BaseSlide {
  kind: 'turtlesim';
  tryThis: string;
  initialX?: number;
  initialY?: number;
  initialTheta?: number;
}

export interface MessageFlowStep {
  id: string;
  title: string;
  detail: string;
  status: 'ok' | 'active' | 'dropped';
}

export interface MessageFlowSlide extends BaseSlide {
  kind: 'msgflow';
  mode: 'pubsub' | 'service' | 'action' | 'qos-mismatch';
  senderLabel: string;
  channelLabel: string;
  receiverLabel: string;
  steps: MessageFlowStep[];
}

export interface TfFrameItem {
  id: string;
  name: string;
  parentId?: string;
  linkType: 'static' | 'dynamic';
  xyz?: string;
}

export interface JointSimConfig {
  parentName: string;
  childName: string;
  jointName: string;
  jointType: 'revolute' | 'continuous' | 'prismatic' | 'fixed';
  originXyz: string;
  originRpy: string;
  axis: string;
}

export interface UrdfTfSlide extends BaseSlide {
  kind: 'urdf';
  viewMode: 'tf-tree' | 'joint-sim';
  frames?: TfFrameItem[];
  jointConfig?: JointSimConfig;
  caption: string;
}

export interface FusionWorkflowStep {
  id: string;
  action: string;
  detail: string;
}

export interface FusionStepSlide extends BaseSlide {
  kind: 'fusion';
  steps: FusionWorkflowStep[];
}

export interface LabSafetySlide extends BaseSlide {
  kind: 'lab';
  labCategory: 'ESP32 / micro-ROS' | '3D Printing' | 'Lab Robot' | 'Lite6 Robot Arm';
  safetyRule: string;
  checklist: string[];
}

export interface ArmKinematicsSlide extends BaseSlide {
  kind: 'armviz';
  mode: 'fk' | 'ik';
  l1Meters?: number;
  l2Meters?: number;
  caption: string;
}

export interface PidSimSlide extends BaseSlide {
  kind: 'pidsim';
  initialKp?: number;
  initialKi?: number;
  initialKd?: number;
  caption: string;
}

export interface PlannerSimSlide extends BaseSlide {
  kind: 'plannersim';
  defaultAlgorithm?: 'rrt' | 'prm';
  caption: string;
}

export interface MoveItDebugSlide extends BaseSlide {
  kind: 'moveitviz';
  caption: string;
}

export type Slide =
  | MindMapSlide
  | DemoSlide
  | ToolSlide
  | CodeSlide
  | TheorySlide
  | ChallengeSlide
  | ShipSlide
  | ExitTicketSlide
  | NoteSlide
  | TeachbackSlide
  | ExamSlide
  | TerminalReplaySlide
  | NodeGraphSlide
  | TurtleSimSlide
  | MessageFlowSlide
  | UrdfTfSlide
  | FusionStepSlide
  | LabSafetySlide
  | ArmKinematicsSlide
  | PidSimSlide
  | PlannerSimSlide
  | MoveItDebugSlide;

export interface Session {
  id: string;
  number: number;
  title: string;
  durationHours: number;
  slides: Slide[];
}

export interface Module {
  id: string;
  code: string;
  title: string;
  sessionCountLabel: string;
  sourceCredit?: string;
  isDraft?: boolean;
  isLocked?: boolean;
  sessions: Session[];
}

export interface Paper {
  id: string;
  title: string;
  subtitle: string;
  totalSessionsLabel: string;
  isLocked?: boolean;
  modules: Module[];
}

export interface CourseCurriculum {
  courseTitle: string;
  papers: Paper[];
}
