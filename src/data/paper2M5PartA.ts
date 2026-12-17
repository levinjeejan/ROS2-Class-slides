import { Session } from '../types/course';

export const PAPER2_M5_PART_A_SESSIONS: Session[] = [
  // ── SESSION 32 ─────────────────────────────────────────────────────────────
  {
    id: 'p2-s32',
    number: 32,
    title: 'Arm Anatomy & 2-Link Forward Kinematics',
    durationHours: 2,
    slides: [
      {
        id: 'p2-s32-master',
        kind: 'mindmap',
        block: 'mindmap',
        isRecap: false,
        title: 'Master Mind-Map',
        subtitle: 'Module 5 · Manipulators & Motion Planning',
        centerLabel: 'Robot Arms',
        presenterNotes: {
          say: 'Module 5 takes us from wheeled bases to 6-DOF robot arms: math, PID control, obstacle planning, MoveIt 2, and the uFactory Lite6 arm.',
          ask: 'How is moving a 6-joint arm harder than driving two wheels on a floor?',
        },
        branches: [
          { id: 'p2m5-b1', label: '2-Link & DH FK', sessionTag: 'S32-33' },
          { id: 'p2m5-b2', label: 'Analytic & Num IK', sessionTag: 'S34-35' },
          { id: 'p2m5-b3', label: 'Arm Dynamics', sessionTag: 'S36' },
          { id: 'p2m5-b4', label: 'PID & Trajectories', sessionTag: 'S37-38' },
          { id: 'p2m5-b5', label: 'RRT & PRM', sessionTag: 'S39' },
          { id: 'p2m5-b6', label: 'MoveIt 2 & Lite6', sessionTag: 'S40-43' },
        ],
      },
      {
        id: 'p2-s32-map',
        kind: 'mindmap',
        block: 'mindmap',
        isRecap: false,
        title: "Today's Map",
        subtitle: 'Session 32',
        centerLabel: '2-Link FK',
        presenterNotes: {
          say: 'See the arm move first, name its parts, then compute where the hand lands.',
          ask: 'If you know your shoulder and elbow angles, can you point to your fingertip?',
        },
        branches: [
          { id: 'p2s32-1', label: 'Joint, Link, Tool' },
          { id: 'p2s32-2', label: 'Degrees of Freedom' },
          { id: 'p2s32-3', label: '2-Link Trig FK' },
          { id: 'p2s32-4', label: 'NumPy Check' },
        ],
      },
      {
        id: 'p2-s32-armviz',
        kind: 'armviz',
        block: 'demo',
        mode: 'fk',
        l1Meters: 0.4,
        l2Meters: 0.3,
        title: 'See It Move: Drag Shoulder & Elbow Angles',
        caption: 'Angles (q1, q2) go IN; the hand position (x, y) comes OUT. Notice radians vs degrees!',
        presenterNotes: {
          say: 'Drag q1 and q2 sliders before showing any sine/cosine formula.',
          ask: 'What happens to (x, y) when both q1 = 0° and q2 = 0°? (Tip reaches 0.70 m!)',
        },
      },
      {
        id: 'p2-s32-theory',
        kind: 'theory',
        block: 'theory',
        title: 'Arm Words & 2-Link Forward Kinematics',
        inPlainWords: 'Links are rigid bones, joints are hinges, DOF counts independent moves, and Forward Kinematics (FK) finds tip (x, y) from joint angles.',
        thinkOfItLike: 'Your own arm reaching for a toy: shoulder and elbow twist (q1, q2) to put your hand (end effector) at (x, y).',
        robotExample: 'x = L1*cos(q1) + L2*cos(q1+q2), y = L1*sin(q1) + L2*sin(q1+q2) — L1, L2 are link meters, q1, q2 are radians.',
        watchOut: 'Never pass degrees directly to cos() or sin() — Python math and NumPy expect radians!',
        stretchNote: 'Every FK input (q1, q2) gives exactly ONE unique hand position (x, y).',
        diagramId: 'fk-2link',
        presenterNotes: {
          say: 'Name every symbol slowly: L1 = upper arm (m), L2 = forearm (m), q1 = shoulder angle (rad), q2 = elbow angle (rad).',
          ask: 'Why does the second link angle equal q1 + q2 instead of just q2?',
        },
      },
      {
        id: 'p2-s32-code',
        kind: 'code',
        block: 'build',
        title: 'Compute 2-Link FK in Python (NumPy)',
        language: 'python',
        packages: ['numpy'],
        code: `import numpy as np                           # Load NumPy trig tools

L1, L2 = 0.50, 0.40                          # Arm bar lengths in meters
q1 = np.radians(45)                          # Convert shoulder 45 deg -> rad
q2 = np.radians(-45)                         # Convert elbow -45 deg -> rad

x = L1 * np.cos(q1) + L2 * np.cos(q1 + q2)   # Hand X coordinate in meters
y = L1 * np.sin(q1) + L2 * np.sin(q1 + q2)   # Hand Y coordinate in meters
print(f"Tip = ({x:.4f}, {y:.4f}) m")         # Print exact tip spot`,
        tryThis: 'Change q2 from -45 to 0 and click Run to watch the tip reach straight out.',
        expectedOutput: 'Tip = (0.7536, 0.3536) m',
        presenterNotes: {
          say: 'Verify live in Pyodide: q1+q2 = 0 deg, so link 2 sits flat horizontal giving (0.7536, 0.3536) m.',
          ask: 'What happens if you delete np.radians() and pass 45 directly?',
        },
      },
      {
        id: 'p2-s32-challenge',
        kind: 'challenge',
        block: 'challenge',
        title: 'Pair Challenge: Arm Reach Function',
        task: 'Write fk_2link(q1_deg, q2_deg, L1=0.40, L2=0.30) returning (x, y) and test (30, 45).',
        pairGoal: 'One types, one checks np.radians() conversion and (q1 + q2) sum.',
        hint: 'Convert both angles with np.radians() before calling np.cos() and np.sin().',
        starterLanguage: 'python',
        packages: ['numpy'],
        starterCode: `import numpy as np

def fk_2link(q1_deg, q2_deg, L1=0.40, L2=0.30):
    # convert angles to radians and return (x, y)
    pass

print(fk_2link(30, 45))`,
        modelSolution: `import numpy as np

def fk_2link(q1_deg, q2_deg, L1=0.40, L2=0.30):
    q1 = np.radians(q1_deg)
    q2 = np.radians(q2_deg)
    x = L1 * np.cos(q1) + L2 * np.cos(q1 + q2)
    y = L1 * np.sin(q1) + L2 * np.sin(q1 + q2)
    return round(float(x), 4), round(float(y), 4)

print(fk_2link(30, 45))`,
        presenterNotes: {
          say: 'Run the starter and model solution right inside the browser.',
          ask: 'For L1=0.40, L2=0.30, what is the maximum reach distance?',
        },
      },
      {
        id: 'p2-s32-exit',
        kind: 'exit',
        block: 'exit',
        title: 'Exit Ticket',
        question: 'Can one pair of angles (q1, q2) ever put a rigid robot hand in TWO places at once?',
        answer: 'No — Forward Kinematics always gives one single unique hand pose.',
        presenterNotes: {
          say: 'Lock this contrast in before Inverse Kinematics in Session 34.',
          ask: 'What unit do np.cos and ROS 2 use for angles? (Radians!)',
        },
      },
    ],
  },

  // ── SESSION 33 ─────────────────────────────────────────────────────────────
  {
    id: 'p2-s33',
    number: 33,
    title: 'Standard DH Parameters (2-Link to 6-DOF Arms)',
    durationHours: 2,
    slides: [
      {
        id: 'p2-s33-map',
        kind: 'mindmap',
        block: 'mindmap',
        isRecap: false,
        title: "Today's Map",
        subtitle: 'Session 33',
        centerLabel: 'Standard DH',
        presenterNotes: {
          say: 'Trig works for 2 flat links, but real 6-joint arms twist in 3D. Denavit-Hartenberg shrinks every joint to 4 numbers.',
          ask: 'Why do engineers pick ONE DH rule and stick to it?',
        },
        branches: [
          { id: 'p2s33-1', label: 'Why 4 Numbers' },
          { id: 'p2s33-2', label: 'Standard vs Craig' },
          { id: 'p2s33-3', label: '6-Joint Chain' },
          { id: 'p2s33-4', label: 'mm -> m Rule' },
        ],
      },
      {
        id: 'p2-s33-theory',
        kind: 'theory',
        block: 'theory',
        title: 'Four Standard (Distal) DH Numbers',
        inPlainWords: 'Denavit-Hartenberg (DH) describes each joint step in 4 numbers: theta (twist Z), d (slide Z), a (bar length X), alpha (tilt X).',
        thinkOfItLike: 'Giving step-by-step dance instructions from one joint hinge to the next: turn, step, reach, tilt.',
        robotExample: 'A 6-DOF arm like uFactory Lite6 chains 6 rows of (theta, d, a, alpha) into one 4x4 tip matrix T_0_6.',
        watchOut: 'We strictly use Standard (Distal) DH — never mix it with Modified (Craig) DH, and always convert mm CAD data to meters (243.3 mm -> 0.2433 m)!',
        stretchNote: 'Standard DH multiplies RotZ(theta) * TransZ(d) * TransX(a) * RotX(alpha); ROS 2 URDF uses 6-value <origin xyz rpy> instead.',
        diagramId: 'dh-standard',
        presenterNotes: {
          say: 'Always state the convention explicitly: Standard (Distal) DH puts frame {i} at the far end of link i.',
          ask: 'In a Revolute arm joint, which of the 4 DH numbers moves when the motor spins? (theta!)',
        },
      },
      {
        id: 'p2-s33-code',
        kind: 'code',
        block: 'build',
        title: 'Build & Multiply Standard DH Matrices',
        language: 'python',
        packages: ['numpy'],
        code: `import numpy as np                           # Load NumPy matrix math

def dh_step(theta, d, a, alpha):             # One Standard (Distal) DH row
    ct, st = np.cos(theta), np.sin(theta)    # Spin angle around Z axis
    ca, sa = np.cos(alpha), np.sin(alpha)    # Fixed twist around X axis
    return np.array([                        # Return 4x4 link transform
        [ct, -st*ca,  st*sa, a*ct],          # X rotation + X shift
        [st,  ct*ca, -ct*sa, a*st],          # Y rotation + Y shift
        [0,   sa,     ca,    d   ],          # Z tilt + Z offset d
        [0,   0,      0,     1   ]])         # Homogeneous row

# 3-DOF arm: Joint 1 d=0.20, a2=0.40, a3=0.30 (same steps extend to 6 joints!)
q = np.radians([45, 30, -30])                # Test joint angles in radians
T = (dh_step(q[0], 0.20, 0.0, np.pi/2)       # Link 1 lifts waist 0.20 m
   @ dh_step(q[1], 0.0,  0.40, 0.0)          # Link 2 upper arm 0.40 m
   @ dh_step(q[2], 0.0,  0.30, 0.0))         # Link 3 forearm 0.30 m
print("Tip xyz (m):", np.round(T[:3, 3], 4)) # Top-right column is (x, y, z)`,
        tryThis: 'Change [45, 30, -30] to [0, 0, 0] and confirm Tip xyz equals [0.7, 0.0, 0.2] m.',
        expectedOutput: 'Tip xyz (m): [0.4571 0.4571 0.4   ]',
        presenterNotes: {
          say: 'Explain why 6-joint arms work the exact same way: just chain 6 @ dh_step(...) calls!',
          ask: 'Where inside the 4x4 matrix T does the tip (x, y, z) position sit? (Top-right column T[:3, 3]!)',
        },
      },
      {
        id: 'p2-s33-note',
        kind: 'note',
        block: 'note',
        title: 'AI Angle & 6-DOF DH Practice',
        category: 'AI angle',
        lines: [
          'AI angle: Always ask AI whether a DH table uses Standard (Distal) or Modified (Craig) DH before copying.',
          '6-DOF rule: A 6-joint robot simply chains T_0_6 = A1 @ A2 @ A3 @ A4 @ A5 @ A6.',
          'Homework: Convert a datasheet link length of 243.3 mm cleanly into meters (0.2433 m).',
        ],
        presenterNotes: {
          say: 'Mixing Standard and Modified DH is the #1 bug when students paste AI kinematics code.',
          ask: 'Why do Lite6 datasheets give mm while ROS 2 wants meters?',
        },
      },
      {
        id: 'p2-s33-exit',
        kind: 'exit',
        block: 'exit',
        title: 'Exit Ticket',
        question: 'A 6-DOF arm table lists link length a2 = 200 mm and offset d1 = 0.2433 m. What is wrong?',
        answer: 'Units are mixed (mm and m) — change 200 mm to 0.200 m before computing FK.',
        presenterNotes: {
          say: 'Strict SI units (meters, radians, kg) save hours of debugging.',
          ask: 'Which 4 symbols define one Standard DH row? (theta, d, a, alpha)',
        },
      },
    ],
  },

  // ── SESSION 34 ─────────────────────────────────────────────────────────────
  {
    id: 'p2-s34',
    number: 34,
    title: 'Analytic 2-Link Inverse Kinematics',
    durationHours: 2,
    slides: [
      {
        id: 'p2-s34-map',
        kind: 'mindmap',
        block: 'mindmap',
        isRecap: false,
        title: "Today's Map",
        subtitle: 'Session 34',
        centerLabel: 'Analytic IK',
        presenterNotes: {
          say: 'Now we flip FK backwards: we pick the target (x, y) first and solve the joint angles!',
          ask: 'How many ways can you bend your elbow to touch one spot on a table?',
        },
        branches: [
          { id: 'p2s34-1', label: 'Flip FK Backwards' },
          { id: 'p2s34-2', label: 'Elbow Up vs Down' },
          { id: 'p2s34-3', label: 'Out of Reach' },
          { id: 'p2s34-4', label: 'Round-Trip Check' },
        ],
      },
      {
        id: 'p2-s34-armviz',
        kind: 'armviz',
        block: 'demo',
        mode: 'ik',
        l1Meters: 0.4,
        l2Meters: 0.3,
        title: 'Click Target (x, y): Watch Elbow Up vs Down',
        caption: 'Click inside the circle to toggle Elbow Down vs Elbow Up, then click outside to see IK fail.',
        presenterNotes: {
          say: 'Notice the robot solves an equation here — it does NOT "think" or "decide" by itself.',
          ask: 'When does IK return zero answers? (When distance r > L1 + L2 or r < |L1 - L2|!)',
        },
      },
      {
        id: 'p2-s34-theory',
        kind: 'theory',
        block: 'theory',
        title: 'Inverse Kinematics: 0, 1, or 2 Answers',
        inPlainWords: 'Inverse Kinematics (IK) solves which joint angles (q1, q2) put the hand at target (x, y).',
        thinkOfItLike: 'Touching a mug on your desk: you can bend your elbow up or bend it down to reach the exact same handle.',
        robotExample: 'cos(q2) = (x²+y² - L1² - L2²) / (2*L1*L2): +acos gives elbow-down, -acos gives elbow-up; if |cos(q2)| > 1, target is out of reach.',
        watchOut: 'Always use atan2(y, x) instead of atan(y / x) so left-side quadrants never flip backward!',
        stretchNote: 'A 7-DOF arm has infinite IK answers (redundant null-space) — helpful for dodging table obstacles.',
        diagramId: 'ik-branches',
        presenterNotes: {
          say: 'Remind beginners: FK has 1 answer; IK can have 0, 1, 2, or infinite answers.',
          ask: 'When is there only ONE IK answer for a 2-link arm? (Right on the outer circle r = L1 + L2!)',
        },
      },
      {
        id: 'p2-s34-code',
        kind: 'code',
        block: 'build',
        title: 'Solve Both IK Branches + Verify With FK',
        language: 'python',
        packages: ['numpy'],
        code: `import numpy as np                           # Load NumPy trig functions

L1, L2 = 0.40, 0.30                          # Link lengths in meters
xt, yt = 0.35, 0.45                          # Desired hand target (x, y)

c2 = (xt**2 + yt**2 - L1**2 - L2**2) / (2 * L1 * L2) # Law of cosines for elbow
if abs(c2) > 1.0:                            # Outside arm reach check
    raise ValueError("Target out of reach!") # Stop safely instead of NaN

for name, sign in [("elbow_down", +1), ("elbow_up", -1)]: # Check both poses
    q2 = sign * np.arccos(c2)                # +q2 = elbow down, -q2 = up
    q1 = np.arctan2(yt, xt) - np.arctan2(L2 * np.sin(q2), L1 + L2 * np.cos(q2)) # Shoulder
    xv = L1 * np.cos(q1) + L2 * np.cos(q1 + q2) # Round-trip FK check X
    yv = L1 * np.sin(q1) + L2 * np.sin(q1 + q2) # Round-trip FK check Y
    print(f"{name:10s}: q={np.round(np.degrees([q1, q2]), 2)} -> ({xv:.4f}, {yv:.4f})")`,
        tryThis: 'Change xt, yt to (0.80, 0.20) and click Run to watch the reach guard catch it.',
        expectedOutput: 'elbow_down: q=[22.13 71.79] -> (0.3500, 0.4500)\nelbow_up  : q=[82.12 -71.79] -> (0.3500, 0.4500)',
        presenterNotes: {
          say: 'Always verify IK by plugging answers straight back into FK!',
          ask: 'Why do both [22.13, 71.79] and [82.12, -71.79] land on the exact same (0.3500, 0.4500)?',
        },
      },
      {
        id: 'p2-s34-exit',
        kind: 'exit',
        block: 'exit',
        title: 'Exit Ticket',
        question: 'Your Python IK crashes with math domain error on acos(). What happened physically?',
        answer: 'The target (x, y) is farther than L1 + L2 or closer than |L1 - L2|, so |cos(q2)| > 1.',
        presenterNotes: {
          say: 'Never ignore reachability checks before calling acos().',
          ask: 'Which function fixes quadrant sign errors? (np.arctan2)',
        },
      },
    ],
  },

  // ── SESSION 35 ─────────────────────────────────────────────────────────────
  {
    id: 'p2-s35',
    number: 35,
    title: 'Numerical IK, Jacobian & Singularities',
    durationHours: 2,
    slides: [
      {
        id: 'p2-s35-map',
        kind: 'mindmap',
        block: 'mindmap',
        isRecap: false,
        title: "Today's Map",
        subtitle: 'Session 35',
        centerLabel: 'Numeric IK',
        presenterNotes: {
          say: '6-DOF arms rarely have tidy 2-line trig formulas. Today we see how MoveIt 2 solves IK step by step.',
          ask: 'How do you find a light switch in a dark room? Reach a little, check, adjust!',
        },
        branches: [
          { id: 'p2s35-1', label: 'What Is Jacobian' },
          { id: 'p2s35-2', label: 'Singularity Lock' },
          { id: 'p2s35-3', label: 'Damped Least Sq' },
          { id: 'p2s35-4', label: 'KDL & TRAC-IK' },
        ],
      },
      {
        id: 'p2-s35-theory',
        kind: 'theory',
        block: 'theory',
        title: 'Jacobian Matrix & Singularities',
        inPlainWords: 'The Jacobian (J) converts tiny joint nudges into hand motion, letting 6-DOF solvers step closer to any target.',
        thinkOfItLike: 'A gearbox dial telling you: "spin shoulder 1°, and your fingertip moves 7 mm left."',
        robotExample: 'When an arm stretches straight (q2 = 0°), det(J) = L1*L2*sin(0) = 0 — a singularity where pulling straight inward fails!',
        watchOut: 'Plain matrix inverse J^-1 blows up to infinite speed near singularities — use Damped Least Squares instead!',
        stretchNote: 'ROS 2 MoveIt 2 uses KDL or TRAC-IK numeric solvers by default so any URDF arm works automatically.',
        diagramId: 'jacobian-singularity',
        presenterNotes: {
          say: 'Keep Jacobian geometry concrete: det(J) = L1*L2*sin(q2). Straight arm -> sin(0)=0 -> zero radial motion!',
          ask: 'Why does MoveIt 2 prefer numeric IK plugins (KDL/TRAC-IK) over hand-written trig?',
        },
      },
      {
        id: 'p2-s35-code',
        kind: 'code',
        block: 'build',
        title: '6-Step Numeric IK Solver (Damped Least Squares)',
        language: 'python',
        packages: ['numpy'],
        code: `import numpy as np                           # Load NumPy linear algebra

L1, L2 = 0.40, 0.30                          # Link lengths in meters
q = np.array([0.2, 0.8])                     # Initial guess (rad)
goal = np.array([0.45, 0.35])                # Target hand (x, y) in meters
lam = 0.05                                   # Safety damping near singularities

for step in range(6):                        # Iterate 6 tiny nudges
    fk = np.array([L1*np.cos(q[0]) + L2*np.cos(q[0]+q[1]),  # Current hand X
                   L1*np.sin(q[0]) + L2*np.sin(q[0]+q[1])]) # Current hand Y
    err = goal - fk                          # Miss vector to goal
    J = np.array([[-L1*np.sin(q[0]) - L2*np.sin(q[0]+q[1]), -L2*np.sin(q[0]+q[1])], # dX/dq
                  [ L1*np.cos(q[0]) + L2*np.cos(q[0]+q[1]),  L2*np.cos(q[0]+q[1])]])# dY/dq
    dq = J.T @ np.linalg.solve(J @ J.T + lam**2 * np.eye(2), err) # Safe damped step
    q = q + dq                               # Nudge joints closer
    print(f"step {step+1}: err={np.linalg.norm(err):.5f} m") # Print miss distance`,
        tryThis: 'Set initial guess q = np.array([0.0, 0.0]) (singularity!) and verify lam=0.05 prevents crash.',
        expectedOutput: 'step 1: err=0.10568 m\nstep 2: err=0.01799 m\nstep 3: err=0.00131 m\nstep 4: err=0.00009 m\nstep 5: err=0.00001 m\nstep 6: err=0.00000 m',
        presenterNotes: {
          say: 'Run this live and watch error drop from 10.6 cm to 0.00000 m in 6 steps!',
          ask: 'What happens if lam = 0.0 and you start at q = [0.0, 0.0]? (Singular matrix crash!)',
        },
      },
      {
        id: 'p2-s35-exit',
        kind: 'exit',
        block: 'exit',
        title: 'Exit Ticket',
        question: 'Why does a straight-out arm (q2 = 0°) cause trouble for numeric IK solvers?',
        answer: 'It is a singularity where det(J) = 0, so plain J^-1 demands infinite joint speeds unless damped.',
        presenterNotes: {
          say: 'Connects directly to MoveIt 2 planning failures later in Session 41.',
          ask: 'Which trick prevents blow-up near singularities? (Damped Least Squares)',
        },
      },
    ],
  },

  // ── SESSION 36 ─────────────────────────────────────────────────────────────
  {
    id: 'p2-s36',
    number: 36,
    title: 'Arm Dynamics: Euler-Lagrange vs Newton-Euler',
    durationHours: 2,
    slides: [
      {
        id: 'p2-s36-map',
        kind: 'mindmap',
        block: 'mindmap',
        isRecap: false,
        title: "Today's Map",
        subtitle: 'Session 36',
        centerLabel: 'Arm Dynamics',
        presenterNotes: {
          say: 'Kinematics ignores weight. Dynamics adds mass, gravity, and motor torque — without heavy algebra.',
          ask: 'Does lifting a 5 kg brick require more motor torque than lifting a feather?',
        },
        branches: [
          { id: 'p2s36-1', label: 'Motion vs Force' },
          { id: 'p2s36-2', label: 'Euler-Lagrange' },
          { id: 'p2s36-3', label: 'Newton-Euler' },
          { id: 'p2s36-4', label: 'Motor Torque Check' },
        ],
      },
      {
        id: 'p2-s36-theory-concepts',
        kind: 'theory',
        block: 'theory',
        title: 'Euler-Lagrange vs Newton-Euler (No Heavy Algebra)',
        inPlainWords: 'Dynamics links joint motion to motor torque (tau) across three parts: M(q)qdd (inertia), C(q,qd)qd (spin forces), and g(q) (gravity).',
        thinkOfItLike: 'Euler-Lagrange tracks the arm energy budget (Kinetic minus Potential); Newton-Euler passes pushes link-by-link from hand back to base.',
        robotExample: 'A Gazebo arm collapses onto the table if URDF <inertial> mass is zero or gravity compensation +g(q) is missing.',
        watchOut: 'Never oversimplify dynamics as just tau = I * qdd — holding an arm horizontal needs big gravity torque g(q) even at zero speed!',
        stretchNote: 'Use Euler-Lagrange for neat 1–2 link math insights; robots run recursive O(n) Newton-Euler in real time for 6-DOF arms.',
        diagramId: 'euler-vs-newton',
        presenterNotes: {
          say: 'Name every symbol in M(q)qdd + C(q,qd)qd + g(q) = tau: M = inertia, C = Coriolis/centrifugal, g = gravity, tau = motor torque (N*m).',
          ask: 'When holding a heavy bag still out in front of you, which term stays large even when qd = 0 and qdd = 0? (Gravity torque g(q)!)',
        },
      },
      {
        id: 'p2-s36-code',
        kind: 'code',
        block: 'build',
        title: 'Compute 1-Link Pendulum Motor Torque',
        language: 'python',
        packages: ['numpy'],
        code: `import numpy as np                           # Load NumPy math tools

m, L, g = 1.5, 0.60, 9.81                    # Mass (kg), bar length (m), gravity
q = np.radians(30)                           # Angle above horizontal (rad)
qdd = 2.0                                    # Angular acceleration (rad/s^2)

I = m * (L ** 2)                             # Rotational inertia = m * L^2 (kg*m^2)
tau_inertia = I * qdd                        # Torque needed to speed up link
tau_gravity = m * g * L * np.cos(q)          # Torque needed to fight gravity
tau_total = tau_inertia + tau_gravity        # Total motor torque required (N*m)

print(f"I={I:.4f}, inertia={tau_inertia:.4f}, gravity={tau_gravity:.4f}")
print(f"Total motor torque = {tau_total:.4f} N*m") # Compare against motor datasheet`,
        tryThis: 'Change q from 30 to 90 degrees (straight up) and watch gravity torque drop to zero.',
        expectedOutput: 'I=0.5400, inertia=1.0800, gravity=7.6461\nTotal motor torque = 8.7261 N*m',
        presenterNotes: {
          say: 'Point out gravity takes 7.65 N*m out of 8.73 N*m here — holding weight dominates slow arms!',
          ask: 'Why do industrial arms mount heavy motors near the base instead of the wrist?',
        },
      },
      {
        id: 'p2-s36-challenge',
        kind: 'challenge',
        block: 'challenge',
        title: 'Pair Challenge: Size the Shoulder Motor',
        task: 'Double the payload mass from 1.5 kg to 3.0 kg at q = 0° horizontal (worst-case gravity) and check if a 15 N*m motor stalls.',
        pairGoal: 'Compute tau_total and print SAFE or STALL.',
        hint: 'At q = 0°, cos(0) = 1.0, giving peak gravity torque m * g * L.',
        starterLanguage: 'python',
        packages: ['numpy'],
        starterCode: `import numpy as np

m, L, g = 3.0, 0.60, 9.81
q = np.radians(0)
qdd = 2.0
# compute tau_total and check against motor_max = 15.0`,
        modelSolution: `import numpy as np

m, L, g = 3.0, 0.60, 9.81
q = np.radians(0)
qdd = 2.0
tau_total = (m * L**2) * qdd + m * g * L * np.cos(q)
print(f"tau={tau_total:.2f} N*m ->", "STALL!" if tau_total > 15.0 else "SAFE")`,
        presenterNotes: {
          say: 'Gives 19.82 N*m > 15.0 N*m -> STALL! Real hardware safety check before buying motors.',
          ask: 'What angle needs the MOST motor torque to hold still? (0° horizontal!)',
        },
      },
      {
        id: 'p2-s36-exit',
        kind: 'exit',
        block: 'exit',
        title: 'Exit Ticket',
        question: 'Which dynamics method is faster in real time for a 6-DOF arm controller: Euler-Lagrange or Newton-Euler?',
        answer: 'Recursive Newton-Euler — it walks forces link-by-link in fast O(n) numeric time.',
        presenterNotes: {
          say: 'Euler-Lagrange builds great insights; Newton-Euler runs fast on real controllers.',
          ask: 'What happens in Gazebo if a link has mass=0?',
        },
      },
    ],
  },

  // ── SESSION 37 ─────────────────────────────────────────────────────────────
  {
    id: 'p2-s37',
    number: 37,
    title: 'PID Control & Joint-Space vs Task-Space',
    durationHours: 2,
    slides: [
      {
        id: 'p2-s37-map',
        kind: 'mindmap',
        block: 'mindmap',
        isRecap: false,
        title: "Today's Map",
        subtitle: 'Session 37',
        centerLabel: 'PID Control',
        presenterNotes: {
          say: 'How does a joint motor actually hold 45° accurately against gravity without bouncing?',
          ask: 'How does car cruise control stay at 60 km/h going uphill?',
        },
        branches: [
          { id: 'p2s37-1', label: 'Error & Feedback' },
          { id: 'p2s37-2', label: 'P, I, D Roles' },
          { id: 'p2s37-3', label: 'Anti-Windup' },
          { id: 'p2s37-4', label: 'Joint vs Task' },
        ],
      },
      {
        id: 'p2-s37-pidsim',
        kind: 'pidsim',
        block: 'demo',
        initialKp: 12,
        initialKi: 0,
        initialKd: 0,
        title: 'Tune P, I, and D Live on a Robot Joint',
        caption: 'Click P only, PD, then PID presets. Notice PID never "learns" — it only reacts to error.',
        presenterNotes: {
          say: 'Walk through P only (wild oscillation), PD (smooth but droops under gravity), and PID (hits 1.00 rad cleanly!).',
          ask: 'Which gain adds braking to stop the arm from overshooting? (Kd!)',
        },
      },
      {
        id: 'p2-s37-theory',
        kind: 'theory',
        block: 'theory',
        title: 'PID Formula & Joint vs Task Space',
        inPlainWords: 'PID computes motor push from error e = target - actual: u = Kp*e + Ki*sum(e*dt) + Kd*(e - prev_e)/dt.',
        thinkOfItLike: 'Car cruise control: P presses harder when far from speed, I lifts uphill sag, and D eases off early as you approach.',
        robotExample: 'Joint-space PID controls each motor angle (q1..q6); task-space control steers hand pose (x, y, z) using IK or the Jacobian.',
        watchOut: 'Always clamp I_sum (anti-windup) so a blocked arm never stores a huge spring force, and never say PID "learns" — it uses fixed math gains!',
        stretchNote: 'In ROS 2, high-speed 1000 Hz PID loops run inside ros2_control hardware/servo drives while MoveIt plans paths above them.',
        diagramId: 'pid-thermostat',
        presenterNotes: {
          say: 'Check all symbols: e = error (rad), Kp/Ki/Kd = fixed tuning numbers, dt = loop time (s), u = motor torque (N*m).',
          ask: 'Why do most real robot arms run PID in joint space rather than task space directly?',
        },
      },
      {
        id: 'p2-s37-code',
        kind: 'code',
        block: 'build',
        title: 'Compare P, PD, and PID in Python',
        language: 'python',
        packages: ['numpy'],
        code: `import numpy as np                           # Load NumPy clip helper

def run_pid(Kp, Ki, Kd):                     # Simulate 1-DOF joint for 4 s
    q, qd, i_sum, prev_e = 0.0, 0.0, 0.0, 1.0 # Start at 0 rad, target 1.0
    dt, I, b, tau_grav = 0.02, 0.5, 0.1, -0.8 # Physics step & gravity droop
    peak = 0.0                               # Track highest overshoot angle
    for k in range(201):                     # 200 steps at 50 Hz (dt=0.02s)
        err = 1.0 - q                        # Current error = target - actual
        i_sum = np.clip(i_sum + err*dt, -2.0, 2.0) # Anti-windup clamp on I!
        d_err = (err - prev_e) / dt if k > 0 else 0.0 # Speed of error change
        prev_e = err                         # Save error for next loop
        u = Kp*err + Ki*i_sum + Kd*d_err     # Compute motor torque u (N*m)
        qd += ((u + tau_grav - b*qd) / I)*dt # Update joint speed
        q += qd * dt                         # Update joint angle
        peak = max(peak, q)                  # Record overshoot peak
    return round(float(peak), 3), round(float(1.0 - q), 4) # Peak + final error

for label, g in [("P  ", (12, 0, 0)), ("PD ", (12, 0, 3.5)), ("PID", (12, 8, 4.0))]:
    print(f"{label}: peak={run_pid(*g)[0]}, final_err={run_pid(*g)[1]}")`,
        tryThis: 'Remove np.clip(...) or lower Kd from 4.0 to 0.5 and watch peak overshoot jump.',
        expectedOutput: 'P  : peak=1.809, final_err=0.4563\nPD : peak=0.956, final_err=0.0667\nPID: peak=1.133, final_err=-0.0111',
        presenterNotes: {
          say: 'Matches the interactive PID slider numbers bit-for-bit!',
          ask: 'Why did PD stop at final_err=0.0667 instead of 0.0? (Gravity droop needs Ki!)',
        },
      },
      {
        id: 'p2-s37-exit',
        kind: 'exit',
        block: 'exit',
        title: 'Exit Ticket',
        question: 'Your robot arm oscillates wildly back and forth around its goal. Which two PID tweaks calm it down?',
        answer: 'Cut Kp (less aggressive push) and raise Kd (more braking/damping).',
        presenterNotes: {
          say: 'Classic robotics interview & lab-bench rule.',
          ask: 'What does clamping i_sum prevent? (Integral windup!)',
        },
      },
    ],
  },
];
