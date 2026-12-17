import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Play, RotateCcw, Shuffle } from 'lucide-react';
import {
  ArmKinematicsSlide,
  MoveItDebugSlide,
  PidSimSlide,
  PlannerSimSlide,
} from '../types/course';
import { EditableText } from './EditableText';

// ─────────────────────────────────────────────────────────────────────────────
// 1. 2-LINK ARM FK & ANALYTIC IK VISUALISER
// ─────────────────────────────────────────────────────────────────────────────
export function ArmKinematicsView({
  slide,
  editMode,
  onUpdateSlide,
}: {
  slide: ArmKinematicsSlide;
  editMode: boolean;
  onUpdateSlide: (patch: Partial<ArmKinematicsSlide>) => void;
}) {
  const L1 = slide.l1Meters ?? 0.4;
  const L2 = slide.l2Meters ?? 0.3;

  const [q1Deg, setQ1Deg] = useState(35);
  const [q2Deg, setQ2Deg] = useState(45);
  const [targetX, setTargetX] = useState(0.35);
  const [targetY, setTargetY] = useState(0.45);
  const [branch, setBranch] = useState<'elbow-down' | 'elbow-up'>('elbow-down');

  useEffect(() => {
    setQ1Deg(35);
    setQ2Deg(45);
    setTargetX(0.35);
    setTargetY(0.45);
    setBranch('elbow-down');
  }, [slide.id]);

  // Compute FK or IK state
  const armState = useMemo(() => {
    if (slide.mode === 'fk') {
      const q1 = (q1Deg * Math.PI) / 180;
      const q2 = (q2Deg * Math.PI) / 180;
      const ex = L1 * Math.cos(q1);
      const ey = L1 * Math.sin(q1);
      const tx = ex + L2 * Math.cos(q1 + q2);
      const ty = ey + L2 * Math.sin(q1 + q2);
      const singular = Math.abs(Math.sin(q2)) < 0.1;
      return {
        reachable: true,
        singular,
        q1Deg,
        q2Deg,
        ex,
        ey,
        tx,
        ty,
        dist: Math.hypot(tx, ty),
      };
    }

    const r = Math.hypot(targetX, targetY);
    const cosQ2 = (targetX * targetX + targetY * targetY - L1 * L1 - L2 * L2) / (2 * L1 * L2);
    if (cosQ2 > 1.0001 || cosQ2 < -1.0001) {
      // Point toward target along straight line to show why it fails
      const ang = Math.atan2(targetY, targetX);
      const ex = L1 * Math.cos(ang);
      const ey = L1 * Math.sin(ang);
      const tx = ex + L2 * Math.cos(ang);
      const ty = ey + L2 * Math.sin(ang);
      return {
        reachable: false,
        singular: false,
        q1Deg: Math.round((ang * 180) / Math.PI),
        q2Deg: 0,
        ex,
        ey,
        tx,
        ty,
        dist: r,
      };
    }

    const clamped = Math.max(-1, Math.min(1, cosQ2));
    const sign = branch === 'elbow-down' ? 1 : -1;
    const q2 = sign * Math.acos(clamped);
    const q1 = Math.atan2(targetY, targetX) - Math.atan2(L2 * Math.sin(q2), L1 + L2 * Math.cos(q2));
    const ex = L1 * Math.cos(q1);
    const ey = L1 * Math.sin(q1);
    const tx = ex + L2 * Math.cos(q1 + q2);
    const ty = ey + L2 * Math.sin(q1 + q2);
    const singular = Math.abs(Math.sin(q2)) < 0.12;

    return {
      reachable: true,
      singular,
      q1Deg: Number(((q1 * 180) / Math.PI).toFixed(1)),
      q2Deg: Number(((q2 * 180) / Math.PI).toFixed(1)),
      ex,
      ey,
      tx,
      ty,
      dist: r,
    };
  }, [slide.mode, q1Deg, q2Deg, targetX, targetY, branch, L1, L2]);

  // SVG coordinates: base at (180, 175), scale 180 px per meter
  const cx = 180;
  const cy = 175;
  const scale = 190;
  const toSvgX = (m: number) => cx + m * scale;
  const toSvgY = (m: number) => cy - m * scale;

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (slide.mode !== 'ik') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * 360;
    const sy = ((e.clientY - rect.top) / rect.height) * 260;
    const mx = Math.max(-0.8, Math.min(0.8, (sx - cx) / scale));
    const my = Math.max(-0.35, Math.min(0.85, (cy - sy) / scale));
    setTargetX(Number(mx.toFixed(2)));
    setTargetY(Number(my.toFixed(2)));
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-lg font-medium text-[#54575F]">
          {slide.mode === 'fk'
            ? 'Interactive 2-Link Forward Kinematics'
            : 'Interactive 2-Link Inverse Kinematics'}
        </p>
        <EditableText
          as="h1"
          value={slide.title}
          editMode={editMode}
          onChange={(title) => onUpdateSlide({ title })}
          className="mt-1 text-[44px] md:text-[60px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        <div className="lg:col-span-7 apple-card p-5 flex flex-col gap-4">
          <svg
            viewBox="0 0 360 260"
            onClick={handleSvgClick}
            className={`w-full h-72 rounded-[16px] bg-[#E4E5E7] border border-[#D1D3D6] ${
              slide.mode === 'ik' ? 'cursor-crosshair' : ''
            }`}
            role="img"
            aria-label="2-link planar robot arm workspace"
          >
            {/* Outer and inner workspace circles */}
            <circle
              cx={cx}
              cy={cy}
              r={(L1 + L2) * scale}
              fill="none"
              stroke="#C8CACD"
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />
            <circle
              cx={cx}
              cy={cy}
              r={Math.abs(L1 - L2) * scale}
              fill="none"
              stroke="#C8CACD"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <line x1="20" y1={cy} x2="340" y2={cy} stroke="#C8CACD" strokeWidth="1" />
            <line x1={cx} y1="15" x2={cx} y2="245" stroke="#C8CACD" strokeWidth="1" />

            {/* Target crosshair in IK mode */}
            {slide.mode === 'ik' && (
              <g>
                <circle
                  cx={toSvgX(targetX)}
                  cy={toSvgY(targetY)}
                  r="8"
                  fill={armState.reachable ? '#A4C639' : '#DC2626'}
                  fillOpacity="0.28"
                  stroke={armState.reachable ? '#6B8A14' : '#DC2626'}
                  strokeWidth="2"
                />
                <circle
                  cx={toSvgX(targetX)}
                  cy={toSvgY(targetY)}
                  r="2.5"
                  fill={armState.reachable ? '#262626' : '#DC2626'}
                />
              </g>
            )}

            {/* Link 1 & Link 2 */}
            <line
              x1={cx}
              y1={cy}
              x2={toSvgX(armState.ex)}
              y2={toSvgY(armState.ey)}
              stroke="#262626"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <line
              x1={toSvgX(armState.ex)}
              y1={toSvgY(armState.ey)}
              x2={toSvgX(armState.tx)}
              y2={toSvgY(armState.ty)}
              stroke="#F2541B"
              strokeWidth="8"
              strokeLinecap="round"
            />

            {/* Joints */}
            <circle cx={cx} cy={cy} r="9" fill="#EFF0F2" stroke="#262626" strokeWidth="3" />
            <circle
              cx={toSvgX(armState.ex)}
              cy={toSvgY(armState.ey)}
              r="7"
              fill="#EFF0F2"
              stroke="#F2541B"
              strokeWidth="2.5"
            />
            <circle
              cx={toSvgX(armState.tx)}
              cy={toSvgY(armState.ty)}
              r="6"
              fill={armState.reachable ? '#A4C639' : '#DC2626'}
              stroke="#262626"
              strokeWidth="2"
            />
          </svg>

          {slide.mode === 'fk' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1 text-sm font-semibold text-[#262626]">
                <span className="flex justify-between font-mono">
                  <span>Shoulder q1</span>
                  <span className="text-[#F2541B]">{q1Deg}°</span>
                </span>
                <input
                  type="range"
                  min={-160}
                  max={160}
                  value={q1Deg}
                  onChange={(e) => setQ1Deg(Number(e.target.value))}
                  className="accent-[#262626] cursor-pointer"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm font-semibold text-[#262626]">
                <span className="flex justify-between font-mono">
                  <span>Elbow q2</span>
                  <span className="text-[#F2541B]">{q2Deg}°</span>
                </span>
                <input
                  type="range"
                  min={-160}
                  max={160}
                  value={q2Deg}
                  onChange={(e) => setQ2Deg(Number(e.target.value))}
                  className="accent-[#F2541B] cursor-pointer"
                />
              </label>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex rounded-full border border-[#D1D3D6] bg-[#E4E5E7] p-0.5">
                  {(['elbow-down', 'elbow-up'] as const).map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBranch(b)}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold cursor-pointer ${
                        branch === b ? 'bg-[#262626] text-[#EAEBEC]' : 'text-[#54575F]'
                      }`}
                    >
                      {b === 'elbow-down' ? 'Elbow Down (+q2)' : 'Elbow Up (-q2)'}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setTargetX(0.75);
                    setTargetY(0.35);
                  }}
                  className="rounded-full border border-[#D1D3D6] bg-[#EFF0F2] px-3 py-1 text-xs font-semibold text-[#54575F] hover:text-[#262626] cursor-pointer"
                >
                  Test Unreachable
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <label className="flex flex-col gap-1 text-xs font-semibold text-[#262626]">
                  <span className="flex justify-between font-mono">
                    <span>Target X</span>
                    <span>{targetX.toFixed(2)} m</span>
                  </span>
                  <input
                    type="range"
                    min={-0.75}
                    max={0.75}
                    step={0.02}
                    value={targetX}
                    onChange={(e) => setTargetX(Number(e.target.value))}
                    className="accent-[#F2541B] cursor-pointer"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs font-semibold text-[#262626]">
                  <span className="flex justify-between font-mono">
                    <span>Target Y</span>
                    <span>{targetY.toFixed(2)} m</span>
                  </span>
                  <input
                    type="range"
                    min={-0.25}
                    max={0.8}
                    step={0.02}
                    value={targetY}
                    onChange={(e) => setTargetY(Number(e.target.value))}
                    className="accent-[#F2541B] cursor-pointer"
                  />
                </label>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 rounded-[24px] border border-[#33363E] bg-[#1E2024] p-7 text-[#EAEBEC] flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-[#F2541B]">
              Live Arm Readout (L1={L1.toFixed(2)}m, L2={L2.toFixed(2)}m)
            </div>

            <div className="rounded-[16px] bg-[#141619] p-4 font-mono text-base leading-relaxed">
              <div>
                q1 = <span className="text-[#A4C639]">{armState.q1Deg}°</span> · q2 ={' '}
                <span className="text-[#FF8A5B]">{armState.q2Deg}°</span>
              </div>
              <div className="mt-1">
                Tip (x, y) ={' '}
                <span className="text-[#F1F2F4]">
                  ({armState.tx.toFixed(3)}, {armState.ty.toFixed(3)}) m
                </span>
              </div>
              <div className="mt-1 text-xs text-[#9EA3A8]">
                Reach r = {armState.dist.toFixed(3)} m (allowed{' '}
                {Math.abs(L1 - L2).toFixed(2)}..{(L1 + L2).toFixed(2)} m)
              </div>
            </div>

            {!armState.reachable && (
              <div className="flex items-start gap-2.5 rounded-[14px] border border-[#DC2626] bg-[#3B1818] p-3.5 text-sm text-[#FECACA]">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Target out of reach! |cos(q2)| &gt; 1 so no IK solution exists.
                </span>
              </div>
            )}

            {armState.reachable && armState.singular && (
              <div className="flex items-start gap-2.5 rounded-[14px] border border-[#F59E0B] bg-[#3B2A12] p-3.5 text-sm text-[#FDE68A]">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Near Singularity (q2 ≈ 0° or 180°): det(J) ≈ 0, arm loses radial freedom.
                </span>
              </div>
            )}
          </div>

          <EditableText
            value={slide.caption}
            editMode={editMode}
            multiline
            onChange={(caption) => onUpdateSlide({ caption })}
            className="text-lg font-medium text-[#D1D3D6]"
          />
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. PID STEP-RESPONSE SIMULATOR
// ─────────────────────────────────────────────────────────────────────────────
export function PidSimulatorView({
  slide,
  editMode,
  onUpdateSlide,
}: {
  slide: PidSimSlide;
  editMode: boolean;
  onUpdateSlide: (patch: Partial<PidSimSlide>) => void;
}) {
  const [kp, setKp] = useState(slide.initialKp ?? 12);
  const [ki, setKi] = useState(slide.initialKi ?? 8);
  const [kd, setKd] = useState(slide.initialKd ?? 4);

  useEffect(() => {
    setKp(slide.initialKp ?? 12);
    setKi(slide.initialKi ?? 8);
    setKd(slide.initialKd ?? 4);
  }, [slide.id, slide.initialKp, slide.initialKi, slide.initialKd]);

  // Exact discrete 1-DOF joint physics matching Paper 2 Module 5 Part B
  const sim = useMemo(() => {
    let q = 0;
    let qd = 0;
    let iSum = 0;
    let prevE = 1;
    const dt = 0.02;
    const I = 0.5;
    const b = 0.1;
    const tauDist = -0.8;
    const target = 1.0;
    const pts: { t: number; q: number }[] = [];
    let peak = 0;

    for (let k = 0; k <= 200; k++) {
      const err = target - q;
      iSum = Math.max(-2, Math.min(2, iSum + err * dt));
      const dErr = k > 0 ? (err - prevE) / dt : 0;
      prevE = err;
      const u = kp * err + ki * iSum + kd * dErr;
      qd += ((u + tauDist - b * qd) / I) * dt;
      q += qd * dt;
      peak = Math.max(peak, q);
      if (k % 2 === 0) pts.push({ t: k * dt, q });
    }

    const finalErr = target - q;
    const overshootPct = Math.max(0, (peak - target) * 100);
    return { pts, peak, finalQ: q, finalErr, overshootPct };
  }, [kp, ki, kd]);

  const pathD = sim.pts
    .map((p, idx) => {
      const x = 35 + (p.t / 4.0) * 305;
      const clampedQ = Math.max(-0.2, Math.min(2.1, p.q));
      const y = 185 - (clampedQ / 2.2) * 165;
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  const targetY = 185 - (1.0 / 2.2) * 165;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-lg font-medium text-[#54575F]">Interactive 1-DOF Joint PID Tuner</p>
        <EditableText
          as="h1"
          value={slide.title}
          editMode={editMode}
          onChange={(title) => onUpdateSlide({ title })}
          className="mt-1 text-[44px] md:text-[60px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        <div className="lg:col-span-7 apple-card p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#54575F]">
              Target = 1.00 rad (with gravity load)
            </span>
            <div className="flex gap-1.5">
              {[
                { label: 'P only', g: [12, 0, 0] },
                { label: 'PD', g: [12, 0, 3.5] },
                { label: 'PID', g: [12, 8, 4.0] },
              ].map((pre) => (
                <button
                  key={pre.label}
                  type="button"
                  onClick={() => {
                    setKp(pre.g[0]);
                    setKi(pre.g[1]);
                    setKd(pre.g[2]);
                  }}
                  className="rounded-full border border-[#D1D3D6] bg-[#E4E5E7] hover:bg-[#262626] hover:text-[#EAEBEC] px-3 py-1 text-xs font-semibold text-[#262626] transition-colors cursor-pointer"
                >
                  {pre.label}
                </button>
              ))}
            </div>
          </div>

          <svg viewBox="0 0 360 210" className="w-full h-56 rounded-[16px] bg-[#E4E5E7] border border-[#D1D3D6]" role="img" aria-label="PID step response curve">
            <line x1="35" y1="185" x2="340" y2="185" stroke="#9EA3A8" strokeWidth="1.5" />
            <line x1="35" y1="20" x2="35" y2="185" stroke="#9EA3A8" strokeWidth="1.5" />
            <line x1="35" y1={targetY} x2="340" y2={targetY} stroke="#6B8A14" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="336" y={targetY - 6} textAnchor="end" fontSize="10" fontWeight="700" fill="#6B8A14">Target 1.0 rad</text>
            <path d={pathD} fill="none" stroke="#F2541B" strokeWidth="3" strokeLinecap="round" />
            <text x="188" y="202" textAnchor="middle" fontSize="10" fill="#54575F">Time: 0 s to 4 s</text>
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1 text-xs font-semibold text-[#262626]">
              <span className="flex justify-between font-mono">
                <span>Kp (Push)</span>
                <span className="text-[#F2541B]">{kp.toFixed(1)}</span>
              </span>
              <input type="range" min={0} max={24} step={0.5} value={kp} onChange={(e) => setKp(Number(e.target.value))} className="accent-[#F2541B] cursor-pointer" />
            </label>
            <label className="flex flex-col gap-1 text-xs font-semibold text-[#262626]">
              <span className="flex justify-between font-mono">
                <span>Ki (Lift Droop)</span>
                <span className="text-[#F2541B]">{ki.toFixed(1)}</span>
              </span>
              <input type="range" min={0} max={14} step={0.5} value={ki} onChange={(e) => setKi(Number(e.target.value))} className="accent-[#F2541B] cursor-pointer" />
            </label>
            <label className="flex flex-col gap-1 text-xs font-semibold text-[#262626]">
              <span className="flex justify-between font-mono">
                <span>Kd (Brake)</span>
                <span className="text-[#F2541B]">{kd.toFixed(1)}</span>
              </span>
              <input type="range" min={0} max={8} step={0.25} value={kd} onChange={(e) => setKd(Number(e.target.value))} className="accent-[#262626] cursor-pointer" />
            </label>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-[24px] border border-[#33363E] bg-[#1E2024] p-7 text-[#EAEBEC] flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-[#F2541B]">
              Response Metrics
            </div>
            <div className="rounded-[16px] bg-[#141619] p-4 font-mono text-base leading-relaxed">
              <div>
                Peak = <span className="text-[#FF8A5B]">{sim.peak.toFixed(3)} rad</span>{' '}
                <span className="text-xs text-[#9EA3A8]">({sim.overshootPct.toFixed(0)}% overshoot)</span>
              </div>
              <div className="mt-1">
                Final angle = <span className="text-[#A4C639]">{sim.finalQ.toFixed(3)} rad</span>
              </div>
              <div className="mt-1">
                Steady error = <span className="text-[#F1F2F4]">{sim.finalErr.toFixed(4)} rad</span>
              </div>
            </div>
            <div className="text-sm text-[#D1D3D6] leading-relaxed">
              {kd < 0.8 && kp > 6
                ? 'Low Kd makes the joint swing past target repeatedly (oscillation).'
                : ki === 0
                  ? 'With Ki = 0, gravity pulls the arm slightly below 1.0 rad (steady-state droop).'
                  : 'Balanced PID reaches 1.00 rad smoothly and erases gravity droop.'}
            </div>
          </div>

          <EditableText
            value={slide.caption}
            editMode={editMode}
            multiline
            onChange={(caption) => onUpdateSlide({ caption })}
            className="text-lg font-medium text-[#D1D3D6]"
          />
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. 2D RRT & PRM PATH PLANNER ANIMATION
// ─────────────────────────────────────────────────────────────────────────────
interface Pt2D {
  x: number;
  y: number;
}

const OBSTACLES = [
  { x: 3.2, y: 1.5, w: 1.2, h: 5.5 },
  { x: 6.2, y: 3.0, w: 1.2, h: 5.8 },
];

function segHitsObstacle(a: Pt2D, b: Pt2D, pad = 0.25): boolean {
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const x = a.x + t * (b.x - a.x);
    const y = a.y + t * (b.y - a.y);
    for (const o of OBSTACLES) {
      if (x >= o.x - pad && x <= o.x + o.w + pad && y >= o.y - pad && y <= o.y + o.h + pad) {
        return true;
      }
    }
  }
  return false;
}

function seededRand(seedInit: number) {
  let s = seedInit;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

export function Planner2DView({
  slide,
  editMode,
  onUpdateSlide,
}: {
  slide: PlannerSimSlide;
  editMode: boolean;
  onUpdateSlide: (patch: Partial<PlannerSimSlide>) => void;
}) {
  const [algo, setAlgo] = useState<'rrt' | 'prm'>(slide.defaultAlgorithm ?? 'rrt');
  const [seed, setSeed] = useState(7);
  const [stepCount, setStepCount] = useState(999);
  const [shortcut, setShortcut] = useState(false);

  useEffect(() => {
    setAlgo(slide.defaultAlgorithm ?? 'rrt');
    setSeed(7);
    setStepCount(999);
    setShortcut(false);
  }, [slide.id, slide.defaultAlgorithm]);

  const start: Pt2D = { x: 1.0, y: 1.5 };
  const goal: Pt2D = { x: 9.0, y: 8.5 };

  const plan = useMemo(() => {
    const rand = seededRand(seed * 97 + (algo === 'rrt' ? 13 : 42));
    if (algo === 'rrt') {
      const nodes: { pt: Pt2D; parent: number }[] = [{ pt: start, parent: -1 }];
      let goalIdx = -1;
      for (let it = 0; it < 260; it++) {
        const sample: Pt2D = rand() < 0.14 ? goal : { x: rand() * 10, y: rand() * 10 };
        let bestIdx = 0;
        let bestD = Infinity;
        nodes.forEach((n, idx) => {
          const d = Math.hypot(n.pt.x - sample.x, n.pt.y - sample.y);
          if (d < bestD) {
            bestD = d;
            bestIdx = idx;
          }
        });
        const near = nodes[bestIdx].pt;
        const step = Math.min(0.85, bestD);
        if (step < 0.05) continue;
        const nextPt: Pt2D = {
          x: near.x + ((sample.x - near.x) / bestD) * step,
          y: near.y + ((sample.y - near.y) / bestD) * step,
        };
        if (!segHitsObstacle(near, nextPt)) {
          const newIdx = nodes.length;
          nodes.push({ pt: nextPt, parent: bestIdx });
          if (Math.hypot(nextPt.x - goal.x, nextPt.y - goal.y) < 0.9 && !segHitsObstacle(nextPt, goal)) {
            goalIdx = nodes.length;
            nodes.push({ pt: goal, parent: newIdx });
            break;
          }
        }
      }
      const rawPath: Pt2D[] = [];
      let cur = goalIdx;
      while (cur >= 0) {
        rawPath.unshift(nodes[cur].pt);
        cur = nodes[cur].parent;
      }
      let finalPath = rawPath;
      if (shortcut && rawPath.length > 2) {
        const trimmed: Pt2D[] = [rawPath[0]];
        let i = 0;
        while (i < rawPath.length - 1) {
          let j = rawPath.length - 1;
          while (j > i + 1 && segHitsObstacle(rawPath[i], rawPath[j])) j--;
          trimmed.push(rawPath[j]);
          i = j;
        }
        finalPath = trimmed;
      }
      const len = finalPath.reduce(
        (acc, p, i) => (i === 0 ? 0 : acc + Math.hypot(p.x - finalPath[i - 1].x, p.y - finalPath[i - 1].y)),
        0
      );
      return {
        edges: nodes.slice(1).map((n) => ({ a: nodes[n.parent].pt, b: n.pt })),
        path: finalPath,
        nodeCount: nodes.length,
        lengthMeters: len,
      };
    }

    // PRM two-phase roadmap
    const pts: Pt2D[] = [start, goal];
    for (let i = 0; i < 65; i++) {
      const p = { x: 0.4 + rand() * 9.2, y: 0.4 + rand() * 9.2 };
      if (!segHitsObstacle(p, p)) pts.push(p);
    }
    const edges: { a: Pt2D; b: Pt2D }[] = [];
    const adj: { to: number; w: number }[][] = pts.map(() => []);
    for (let i = 0; i < pts.length; i++) {
      const dists = pts
        .map((q, j) => ({ j, d: Math.hypot(pts[i].x - q.x, pts[i].y - q.y) }))
        .filter((e) => e.j !== i && e.d < 2.8)
        .sort((a, b) => a.d - b.d)
        .slice(0, 6);
      for (const e of dists) {
        if (!segHitsObstacle(pts[i], pts[e.j])) {
          if (i < e.j) edges.push({ a: pts[i], b: pts[e.j] });
          adj[i].push({ to: e.j, w: e.d });
          adj[e.j].push({ to: i, w: e.d });
        }
      }
    }
    // Simple Dijkstra from 0 (start) to 1 (goal)
    const dist = pts.map(() => Infinity);
    const prev = pts.map(() => -1);
    const vis = pts.map(() => false);
    dist[0] = 0;
    for (let k = 0; k < pts.length; k++) {
      let u = -1;
      for (let i = 0; i < pts.length; i++) if (!vis[i] && (u === -1 || dist[i] < dist[u])) u = i;
      if (u === -1 || dist[u] === Infinity) break;
      vis[u] = true;
      for (const nx of adj[u]) {
        if (dist[u] + nx.w < dist[nx.to]) {
          dist[nx.to] = dist[u] + nx.w;
          prev[nx.to] = u;
        }
      }
    }
    const path: Pt2D[] = [];
    if (dist[1] < Infinity) {
      let cur = 1;
      while (cur !== -1) {
        path.unshift(pts[cur]);
        cur = prev[cur];
      }
    }
    return {
      edges,
      path,
      nodeCount: pts.length,
      lengthMeters: dist[1] < Infinity ? dist[1] : 0,
    };
  }, [algo, seed, shortcut]);

  const visibleEdges = plan.edges.slice(0, stepCount);
  const showPath = stepCount >= plan.edges.length;
  const toX = (x: number) => 20 + (x / 10) * 320;
  const toY = (y: number) => 210 - (y / 10) * 190;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-lg font-medium text-[#54575F]">Interactive Obstacle Path Planner</p>
        <EditableText
          as="h1"
          value={slide.title}
          editMode={editMode}
          onChange={(title) => onUpdateSlide({ title })}
          className="mt-1 text-[44px] md:text-[60px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        <div className="lg:col-span-7 apple-card p-5 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-full border border-[#D1D3D6] bg-[#E4E5E7] p-0.5">
              {(['rrt', 'prm'] as const).map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => {
                    setAlgo(a);
                    setStepCount(999);
                  }}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold cursor-pointer ${
                    algo === a ? 'bg-[#262626] text-[#EAEBEC]' : 'text-[#54575F]'
                  }`}
                >
                  {a === 'rrt' ? 'RRT (Single Tree)' : 'PRM (Roadmap)'}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {algo === 'rrt' && (
                <button
                  type="button"
                  onClick={() => setShortcut((s) => !s)}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer ${
                    shortcut
                      ? 'border-[#F2541B] bg-[#F2541B] text-[#EAEBEC]'
                      : 'border-[#D1D3D6] bg-[#EFF0F2] text-[#262626]'
                  }`}
                >
                  {shortcut ? 'Shortcut On' : 'Shortcut Path'}
                </button>
              )}
              <button
                type="button"
                onClick={() => setStepCount((c) => (c >= plan.edges.length ? 12 : plan.edges.length))}
                className="inline-flex items-center gap-1 rounded-full bg-[#262626] px-3 py-1 text-xs font-semibold text-[#EAEBEC] cursor-pointer"
              >
                <Play className="h-3 w-3" />
                <span>{stepCount < plan.edges.length ? 'Show All' : 'Step Grow'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSeed((s) => s + 1);
                  setStepCount(999);
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[#D1D3D6] bg-[#EFF0F2] px-3 py-1 text-xs font-semibold text-[#262626] cursor-pointer"
              >
                <Shuffle className="h-3 w-3" />
                <span>Re-roll</span>
              </button>
            </div>
          </div>

          <svg viewBox="0 0 360 230" className="w-full h-64 rounded-[16px] bg-[#E4E5E7] border border-[#D1D3D6]" role="img" aria-label="RRT and PRM obstacle path planner">
            {/* Obstacles with C-space padding */}
            {OBSTACLES.map((o, i) => (
              <g key={i}>
                <rect
                  x={toX(o.x - 0.25)}
                  y={toY(o.y + o.h + 0.25)}
                  width={((o.w + 0.5) / 10) * 320}
                  height={((o.h + 0.5) / 10) * 190}
                  rx="6"
                  fill="#9EA3A8"
                  fillOpacity="0.28"
                  stroke="#9EA3A8"
                  strokeDasharray="3 3"
                />
                <rect
                  x={toX(o.x)}
                  y={toY(o.y + o.h)}
                  width={(o.w / 10) * 320}
                  height={(o.h / 10) * 190}
                  rx="4"
                  fill="#262626"
                />
              </g>
            ))}

            {/* Tree / Roadmap edges */}
            {visibleEdges.map((e, i) => (
              <line
                key={i}
                x1={toX(e.a.x)}
                y1={toY(e.a.y)}
                x2={toX(e.b.x)}
                y2={toY(e.b.y)}
                stroke={algo === 'rrt' ? '#F2541B' : '#54575F'}
                strokeOpacity="0.55"
                strokeWidth="1.4"
              />
            ))}

            {/* Final path */}
            {showPath && plan.path.length > 1 && (
              <polyline
                points={plan.path.map((p) => `${toX(p.x)},${toY(p.y)}`).join(' ')}
                fill="none"
                stroke="#A4C639"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            <circle cx={toX(start.x)} cy={toY(start.y)} r="6" fill="#262626" stroke="#EAEBEC" strokeWidth="2" />
            <circle cx={toX(goal.x)} cy={toY(goal.y)} r="6" fill="#F2541B" stroke="#EAEBEC" strokeWidth="2" />
          </svg>

          {stepCount < plan.edges.length && (
            <input
              type="range"
              min={1}
              max={Math.max(1, plan.edges.length)}
              value={stepCount}
              onChange={(e) => setStepCount(Number(e.target.value))}
              className="accent-[#F2541B] cursor-pointer"
            />
          )}
        </div>

        <div className="lg:col-span-5 rounded-[24px] border border-[#33363E] bg-[#1E2024] p-7 text-[#EAEBEC] flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-[#F2541B]">
              {algo === 'rrt' ? 'RRT Statistics' : 'PRM Roadmap Statistics'}
            </div>
            <div className="rounded-[16px] bg-[#141619] p-4 font-mono text-base leading-relaxed">
              <div>
                Sampled nodes: <span className="text-[#FF8A5B]">{plan.nodeCount}</span>
              </div>
              <div>
                Waypoints: <span className="text-[#A4C639]">{plan.path.length}</span>
              </div>
              <div>
                Path length:{' '}
                <span className="text-[#F1F2F4]">
                  {plan.lengthMeters > 0 ? `${plan.lengthMeters.toFixed(2)} m` : 'No path'}
                </span>
              </div>
            </div>
            <div className="text-sm text-[#D1D3D6] leading-relaxed">
              Grey dashed halo shows C-space obstacle inflation. Neither basic RRT nor PRM guarantees the shortest route unless you run shortcutting or RRT*.
            </div>
          </div>

          <EditableText
            value={slide.caption}
            editMode={editMode}
            multiline
            onChange={(caption) => onUpdateSlide({ caption })}
            className="text-lg font-medium text-[#D1D3D6]"
          />
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. MOVEIT 2 RVIZ GOAL & FAILURE-LOG EXPLORER
// ─────────────────────────────────────────────────────────────────────────────
const MOVEIT_SCENARIOS = [
  {
    id: 'joint',
    label: 'Joint Goal',
    ok: true,
    status: 'PLANNING SUCCEEDED (RRTConnect, 0.04s)',
    detail: 'Moves smoothly in joint angles (q1..q6) along a curved hand arc. Always safe from straight-line singularities.',
    fix: 'Use Joint Goals whenever the exact hand line between A and B does not matter.',
  },
  {
    id: 'cartesian',
    label: 'Cartesian Goal',
    ok: true,
    status: 'CARTESIAN PATH 100% ACHIEVED',
    detail: 'Keeps the gripper moving in a straight line (e.g. sliding a peg into a slot) by solving IK at dozens of tiny steps.',
    fix: 'Requires all intermediate steps to stay inside reach and away from singularities.',
  },
  {
    id: 'collision',
    label: 'Fail: Start Collision',
    ok: false,
    status: 'ABORTED: Start state in self/table collision',
    detail: 'Even a tiny 2 mm overlap between gripper mesh and table blocks OMPL from starting any tree.',
    fix: 'Nudge arm clear of the table, add safety padding check, or verify URDF <collision> geometry.',
  },
  {
    id: 'limits',
    label: 'Fail: Joint Limits',
    ok: false,
    status: 'ABORTED: Joint target exceeds URDF limits',
    detail: 'Requested wrist rotation (+210°) passed Lite6 physical joint hard-stop or velocity bounds.',
    fix: 'Check joint_limits.yaml and <limit lower/upper> in URDF/XACRO before planning.',
  },
  {
    id: 'noik',
    label: 'Fail: No IK',
    ok: false,
    status: 'FAILED: No IK solution (out of reach / singular)',
    detail: 'Target pose sits outside the 440 mm reach sphere or requires an impossible wrist twist.',
    fix: 'Move target closer, relax orientation tolerance, or switch KDL -> TRAC-IK.',
  },
] as const;

export function MoveItDebugView({
  slide,
  editMode,
  onUpdateSlide,
}: {
  slide: MoveItDebugSlide;
  editMode: boolean;
  onUpdateSlide: (patch: Partial<MoveItDebugSlide>) => void;
}) {
  const [scenarioId, setScenarioId] = useState<string>('joint');

  useEffect(() => {
    setScenarioId('joint');
  }, [slide.id]);

  const sc = MOVEIT_SCENARIOS.find((s) => s.id === scenarioId) ?? MOVEIT_SCENARIOS[0];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-lg font-medium text-[#54575F]">MoveIt 2 MotionPlanning Panel Simulator</p>
        <EditableText
          as="h1"
          value={slide.title}
          editMode={editMode}
          onChange={(title) => onUpdateSlide({ title })}
          className="mt-1 text-[44px] md:text-[60px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#262626]"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {MOVEIT_SCENARIOS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setScenarioId(item.id)}
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              scenarioId === item.id
                ? item.ok
                  ? 'border-[#262626] bg-[#262626] text-[#EAEBEC]'
                  : 'border-[#F2541B] bg-[#F2541B] text-[#EAEBEC]'
                : 'border-[#D1D3D6] bg-[#EFF0F2] text-[#262626] hover:border-[#262626]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        <div className="lg:col-span-6 apple-card p-6 flex flex-col items-center justify-center gap-4">
          <svg viewBox="0 0 340 210" className="w-full h-56 rounded-[16px] bg-[#E4E5E7] border border-[#D1D3D6]" role="img" aria-label="MoveIt planning goal and failure visualization">
            {/* Table */}
            <rect x="20" y="170" width="300" height="16" rx="4" fill="#262626" />
            <text x="170" y="182" textAnchor="middle" fontSize="9" fill="#9EA3A8" fontFamily="monospace">Planning Scene: Table</text>

            {/* Arm illustration based on scenario */}
            {sc.id === 'joint' && (
              <g>
                <path d="M 90 170 L 125 90 L 210 105" fill="none" stroke="#262626" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 210 105 Q 240 60 270 115" fill="none" stroke="#A4C639" strokeWidth="3.5" strokeDasharray="5 4" />
                <circle cx="270" cy="115" r="7" fill="#A4C639" stroke="#262626" strokeWidth="2" />
                <text x="240" y="55" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6B8A14">Curved Joint Arc</text>
              </g>
            )}
            {sc.id === 'cartesian' && (
              <g>
                <path d="M 80 170 L 115 95 L 185 110" fill="none" stroke="#262626" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="185" y1="110" x2="280" y2="110" stroke="#F2541B" strokeWidth="4" strokeDasharray="5 3" />
                <circle cx="280" cy="110" r="7" fill="#A4C639" stroke="#262626" strokeWidth="2" />
                <text x="232" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F2541B">Straight Line</text>
              </g>
            )}
            {sc.id === 'collision' && (
              <g>
                <path d="M 90 170 L 140 120 L 215 173" fill="none" stroke="#262626" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="215" cy="173" r="14" fill="#DC2626" fillOpacity="0.35" stroke="#DC2626" strokeWidth="2.5" />
                <text x="215" y="148" textAnchor="middle" fontSize="11" fontWeight="700" fill="#DC2626">Mesh touches table!</text>
              </g>
            )}
            {sc.id === 'limits' && (
              <g>
                <path d="M 100 170 L 145 85 L 120 140" fill="none" stroke="#262626" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="145" cy="85" r="15" fill="none" stroke="#F2541B" strokeWidth="2.5" strokeDasharray="3 3" />
                <text x="215" y="75" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F2541B">Joint limit exceeded</text>
              </g>
            )}
            {sc.id === 'noik' && (
              <g>
                <circle cx="90" cy="170" r="115" fill="none" stroke="#9EA3A8" strokeWidth="1.5" strokeDasharray="4 4" />
                <path d="M 90 170 L 155 120 L 200 85" fill="none" stroke="#262626" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="290" cy="60" r="8" fill="#DC2626" />
                <text x="275" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#DC2626">Outside reach!</text>
              </g>
            )}
          </svg>
        </div>

        <div className="lg:col-span-6 rounded-[24px] border border-[#33363E] bg-[#1E2024] p-7 text-[#EAEBEC] flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide">
              {sc.ok ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-[#A4C639]" />
                  <span className="text-[#A4C639]">{sc.status}</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="h-4 w-4 text-[#F2541B]" />
                  <span className="text-[#F2541B]">{sc.status}</span>
                </>
              )}
            </div>

            <div className="rounded-[16px] bg-[#141619] p-4 text-base leading-relaxed text-[#F1F2F4]">
              {sc.detail}
            </div>

            <div className="rounded-[16px] border border-[#33363E] bg-[#25282E] p-4 text-sm text-[#D1D3D6]">
              <span className="font-bold text-[#A4C639]">Fix / Rule: </span>
              {sc.fix}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <EditableText
              value={slide.caption}
              editMode={editMode}
              multiline
              onChange={(caption) => onUpdateSlide({ caption })}
              className="text-base font-medium text-[#9EA3A8]"
            />
            <button
              type="button"
              onClick={() => setScenarioId('joint')}
              className="shrink-0 inline-flex items-center gap-1 rounded-full border border-[#454954] px-3 py-1.5 text-xs font-semibold text-[#EAEBEC] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
