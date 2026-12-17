import { Session } from '../types/course';

export const PAPER2_M5_PART_B_SESSIONS: Session[] = [
  // ── SESSION 38 ─────────────────────────────────────────────────────────────
  {
    id: 'p2-s38',
    number: 38,
    title: 'Trajectory Planning & Time Scaling',
    durationHours: 2,
    slides: [
      {
        id: 'p2-s38-map',
        kind: 'mindmap',
        block: 'mindmap',
        isRecap: false,
        title: "Today's Map",
        subtitle: 'Session 38',
        centerLabel: 'Trajectories',
        presenterNotes: {
          say: 'A path says WHERE to go. A trajectory adds WHEN to pass every point smoothly.',
          ask: 'Why would jumping straight from 0° to 90° shake a real robot arm violently?',
        },
        branches: [
          { id: 'p2s38-1', label: 'Path vs Trajectory' },
          { id: 'p2s38-2', label: 'C-Space Map' },
          { id: 'p2s38-3', label: 'Cubic vs Quintic' },
          { id: 'p2s38-4', label: 'Trapezoid Speed' },
        ],
      },
      {
        id: 'p2-s38-theory',
        kind: 'theory',
        block: 'theory',
        title: 'Path vs Timed Trajectory & Smooth Scaling',
        inPlainWords: 'A path is a list of angles; a trajectory adds timestamps (t) so speed and acceleration ramp gently.',
        thinkOfItLike: 'Walking from chair to door (path) vs easing out smoothly, cruising, and stopping softly without spilling coffee (trajectory).',
        robotExample: 'Configuration space (C-space) turns every arm pose into one joint point (q1..q6); quintic s(tau)=10*tau^3-15*tau^4+6*tau^5 starts and ends at 0 speed and 0 accel.',
        watchOut: 'Cubic trajectories start with zero speed, but their acceleration jumps suddenly at t=0 and t=T — rattling weak gears.',
        stretchNote: 'MoveIt 2 uses Time-Optimal Trajectory Generation (TOTG) to scale paths safely within joint speed and acceleration limits.',
        diagramId: 'traj-scaling',
        presenterNotes: {
          say: 'Name every symbol: tau = t / T (progress 0 to 1), qf = goal angle (rad), T = total move time (s).',
          ask: 'Why do industrial arms prefer quintic or trapezoidal ramps over raw step jumps?',
        },
      },
      {
        id: 'p2-s38-code',
        kind: 'code',
        block: 'build',
        title: 'Cubic vs Quintic Time Scaling in Python',
        language: 'python',
        packages: ['numpy'],
        code: `import numpy as np                           # Load NumPy math helpers

qf, T = 2.0, 2.0                             # Move 2.0 rad in T = 2.0 seconds
for t in [0.0, 0.5, 1.0, 1.5, 2.0]:          # Sample 5 timestamps along move
    tau = t / T                              # Normalized progress 0.0 -> 1.0
    q_cub = qf * (3*tau**2 - 2*tau**3)       # Cubic position at time t
    v_cub = qf * (6*tau - 6*tau**2) / T      # Cubic speed at time t
    q_qui = qf * (10*tau**3 - 15*tau**4 + 6*tau**5) # Quintic position at t
    v_qui = qf * (30*tau**2 - 60*tau**3 + 30*tau**4) / T # Quintic speed
    print(f"t={t:.1f}s -> Cubic(q={q_cub:.3f}, v={v_cub:.3f}) | Quintic(q={q_qui:.3f}, v={v_qui:.3f})")`,
        tryThis: 'Change T from 2.0 to 1.0 seconds and watch peak velocity double.',
        expectedOutput:
          't=0.0s -> Cubic(q=0.000, v=0.000) | Quintic(q=0.000, v=0.000)\nt=0.5s -> Cubic(q=0.312, v=1.125) | Quintic(q=0.207, v=1.055)\nt=1.0s -> Cubic(q=1.000, v=1.500) | Quintic(q=1.000, v=1.875)\nt=1.5s -> Cubic(q=1.688, v=1.125) | Quintic(q=1.793, v=1.055)\nt=2.0s -> Cubic(q=2.000, v=0.000) | Quintic(q=2.000, v=0.000)',
        presenterNotes: {
          say: 'Notice quintic reaches a higher midpoint peak speed (1.875 vs 1.500 rad/s) so start/end acceleration can be zero!',
          ask: 'At t = 1.0 s (halfway), what position do BOTH cubic and quintic hit? (1.000 rad!)',
        },
      },
      {
        id: 'p2-s38-challenge',
        kind: 'challenge',
        block: 'challenge',
        title: 'Pair Challenge: Trapezoid Cruise Speed',
        task: 'Compute the flat cruise speed v_cruise = distance / (T - t_accel) for distance = 2.0 rad, T = 2.0 s, ramp time t_accel = 0.4 s.',
        pairGoal: 'One writes the 3-line formula; partner verifies motor max limit = 2.0 rad/s.',
        hint: 'Subtract one ramp time t_accel from total time T before dividing distance.',
        starterLanguage: 'python',
        packages: ['numpy'],
        starterCode: `dist = 2.0   # total radians to rotate
T = 2.0      # total move time (s)
t_acc = 0.4  # accel ramp duration (s)
# compute v_cruise and print SAFE or TOO FAST vs limit 2.0 rad/s`,
        modelSolution: `dist = 2.0
T = 2.0
t_acc = 0.4
v_cruise = dist / (T - t_acc)
print(f"v_cruise = {v_cruise:.3f} rad/s ->", "SAFE" if v_cruise <= 2.0 else "TOO FAST")`,
        presenterNotes: {
          say: 'v_cruise = 2.0 / 1.6 = 1.250 rad/s -> SAFE below 2.0 rad/s.',
          ask: 'What happens to v_cruise if you shrink T to 1.2 seconds?',
        },
      },
      {
        id: 'p2-s38-exit',
        kind: 'exit',
        block: 'exit',
        title: 'Exit Ticket',
        question: 'What one ingredient turns a pure geometric path into a robot trajectory?',
        answer: 'Time — adding timestamps, velocities, and accelerations at every waypoint.',
        presenterNotes: {
          say: 'Next session finds obstacle-free geometric paths before timing them.',
          ask: 'What happens if you feed raw waypoints straight to a motor with zero time scaling?',
        },
      },
    ],
  },

  // ── SESSION 39 ─────────────────────────────────────────────────────────────
  {
    id: 'p2-s39',
    number: 39,
    title: 'Path Planning: RRT & PRM',
    durationHours: 2,
    slides: [
      {
        id: 'p2-s39-map',
        kind: 'mindmap',
        block: 'mindmap',
        isRecap: false,
        title: "Today's Map",
        subtitle: 'Session 39',
        centerLabel: 'RRT & PRM',
        presenterNotes: {
          say: 'Before timing a smooth trajectory, a robot needs a collision-free route around obstacles.',
          ask: 'How would you escape a messy maze without checking every square millimeter?',
        },
        branches: [
          { id: 'p2s39-1', label: 'Why Sample Random' },
          { id: 'p2s39-2', label: 'RRT Tree Search' },
          { id: 'p2s39-3', label: 'PRM Roadmap' },
          { id: 'p2s39-4', label: 'Shortcutting & RRT*' },
        ],
      },
      {
        id: 'p2-s39-plannersim',
        kind: 'plannersim',
        block: 'demo',
        defaultAlgorithm: 'rrt',
        title: 'Watch RRT & PRM Navigate Obstacles Live',
        caption: 'Toggle RRT vs PRM, scrub tree growth, then turn On Path Shortcutting to trim zig-zags.',
        presenterNotes: {
          say: 'Let students see RRT grow fast from Start vs PRM building a reusable road map across free space.',
          ask: 'Why is the raw RRT orange line jagged until you turn Shortcutting on?',
        },
      },
      {
        id: 'p2-s39-theory',
        kind: 'theory',
        block: 'theory',
        title: 'RRT vs PRM: Guarantees & Path Shortcutting',
        inPlainWords: 'RRT grows a fast tree from start for one trip; PRM maps free space once so many trips can reuse it.',
        thinkOfItLike: 'RRT explores a corn maze by branching toward open spots; PRM draws a city subway map before taking trips.',
        robotExample: 'MoveIt 2 defaults to bidirectional RRTConnect (two trees meeting in the middle) inside the OMPL planning plugin.',
        watchOut: 'Raw RRT finds A safe path fast (probabilistically complete), NOT the shortest path — always run shortcutting or RRT*!',
        stretchNote: 'Every straight edge between two free nodes must be collision-checked at small steps so links never clip box corners.',
        diagramId: 'rrt-vs-prm',
        presenterNotes: {
          say: 'Be clear on guarantees: RRT is probabilistically complete (finds a path if given enough samples), RRT* is asymptotically optimal.',
          ask: 'Which planner is better if a static table stays the same across 50 pick-and-place moves? (PRM!)',
        },
      },
      {
        id: 'p2-s39-code',
        kind: 'code',
        block: 'build',
        title: 'Build a 2D RRT Obstacle Planner in Python',
        language: 'python',
        code: `import random, math                          # Standard Python random + math

random.seed(7)                               # Repeat exact same tree every run
start, goal = (1.0, 1.0), (9.0, 9.0)         # Start and goal in 10x10 room
nodes, parent = [start], {0: -1}             # Tree root + parent lookup
goal_idx = None                              # Index when branch reaches goal

def hits_wall(ax, ay, bx, by):               # Sample edge 11 times for wall hit
    for s in range(11):                      # Check every 10% along segment
        t = s / 10.0                         # Interpolation fraction 0..1
        px, py = ax + t*(bx-ax), ay + t*(by-ay) # Point along segment
        if abs(px - 5.0) < 0.35 and 0.0 <= py <= 6.5: # Vertical wall x=5, y<=6.5
            return True                      # Segment clips wall!
    return False                             # Edge is collision-free

for _ in range(300):                         # Grow up to 300 random branches
    rx, ry = goal if random.random() < 0.25 else (random.uniform(0, 10), random.uniform(0, 10)) # Aim 25% darts at goal
    near_i = min(range(len(nodes)), key=lambda i: math.hypot(nodes[i][0]-rx, nodes[i][1]-ry))   # Closest existing node
    nx, ny = nodes[near_i]                   # Nearest existing tree node
    d = max(1e-6, math.hypot(rx - nx, ry - ny)) # Distance to dart
    cx, cy = nx + min(1.0, d)*(rx-nx)/d, ny + min(1.0, d)*(ry-ny)/d # Step <= 1.0 m
    if not hits_wall(nx, ny, cx, cy):        # Keep branch only if wall-free
        nodes.append((cx, cy))               # Add new node to tree
        parent[len(nodes) - 1] = near_i      # Link child back to parent
        if math.hypot(cx - goal[0], cy - goal[1]) < 0.8: # Reached goal bubble!
            goal_idx = len(nodes) - 1        # Save winning node index
            break                            # Stop growing tree

path, cur = [], goal_idx                     # Trace back from goal to start
while cur is not None and cur != -1:         # Walk parent pointers
    path.append(nodes[cur]); cur = parent[cur] # Collect point, step backward
path.reverse()                               # Flip to Start -> Goal order
length = sum(math.hypot(path[i+1][0]-path[i][0], path[i+1][1]-path[i][1]) for i in range(len(path)-1)) # Total path length (m)
print(f"Tree nodes={len(nodes)}, path_pts={len(path)}, path_len={length:.2f} m")`,
        tryThis: 'Change random.seed(7) to random.seed(12) and compare tree node counts.',
        expectedOutput: 'Tree nodes=27, path_pts=14, path_len=12.98 m',
        presenterNotes: {
          say: 'Point out hits_wall checks 11 intermediate points along each step — never check endpoints only!',
          ask: 'Why did we aim 25% of random darts straight at goal?',
        },
      },
      {
        id: 'p2-s39-exit',
        kind: 'exit',
        block: 'exit',
        title: 'Exit Ticket',
        question: 'Your raw RRT path dodges a box safely, but zig-zags unnecessarily across empty space. What fix do you run next?',
        answer: 'Run path shortcutting (or pick RRT*) to skip needless intermediate zig-zag points.',
        presenterNotes: {
          say: 'Next session wires OMPL planners into MoveIt 2 on ROS 2 Humble.',
          ask: 'Does MoveIt 2 hand raw RRT points or timed trajectories to controllers? (Timed trajectories!)',
        },
      },
    ],
  },

  // ── SESSION 40 ─────────────────────────────────────────────────────────────
  {
    id: 'p2-s40',
    number: 40,
    title: 'MoveIt 2: Setup, Planning Groups & Controllers',
    durationHours: 2,
    slides: [
      {
        id: 'p2-s40-map',
        kind: 'mindmap',
        block: 'mindmap',
        isRecap: false,
        title: "Today's Map",
        subtitle: 'Session 40 · ROS 2 Humble · Ubuntu 22.04',
        centerLabel: 'MoveIt 2 Setup',
        presenterNotes: {
          say: 'Sessions 32–39 taught FK, IK, PID, trajectories, and RRT. MoveIt 2 packages all five together for ROS 2.',
          ask: 'Which part turns an arm target into a smooth joint trajectory automatically?',
        },
        branches: [
          { id: 'p2s40-1', label: 'Setup Assistant' },
          { id: 'p2s40-2', label: 'SRDF Groups' },
          { id: 'p2s40-3', label: 'OMPL + TOTG' },
          { id: 'p2s40-4', label: 'ros2_control Link' },
        ],
      },
      {
        id: 'p2-s40-tool',
        kind: 'tool',
        block: 'tool',
        title: 'MoveIt 2: The Motion Planning Stack',
        toolName: 'MoveIt 2 + OMPL + ros2_control',
        whatItIs: 'ROS 2 Humble motion-planning framework linking URDF/SRDF, collision checking, OMPL (RRTConnect), IK, and joint controllers.',
        whyUsed: 'Instead of hand-coding 6-DOF IK + RRT + time scaling per robot, one MoveIt config plans safe paths for any arm.',
        diagramId: 'moveit-pipeline',
        presenterNotes: {
          say: 'Note on source material: MoveIt 2 (Part C) was not yet written in the notes repo, so verify exact lab apt packages on the Humble workstation.',
          ask: 'Which file holds the links/joints (URDF) vs planning groups and disabled self-collisions (SRDF)?',
        },
      },
      {
        id: 'p2-s40-theory',
        kind: 'theory',
        block: 'theory',
        title: 'Planning Groups, SRDF & JointTrajectoryController',
        inPlainWords: 'URDF defines the physical bones; SRDF names Planning Groups ("arm", "gripper"), home poses, and safe link pairs.',
        thinkOfItLike: 'URDF is your skeleton; SRDF labels "my right arm" and "my hand" so a planner only moves the group you ask for.',
        robotExample: 'MoveIt 2 solves IK + OMPL path + time scaling, then sends a FollowJointTrajectory action to ros2_control.',
        watchOut: 'Controller names in moveit_controllers.yaml MUST match ros2_controllers.yaml letter-for-letter, or execution aborts!',
        stretchNote: 'The Self-Collision Matrix generated by Setup Assistant skips adjacent links so MoveIt never flags elbow-touching-upper-arm as a crash.',
        diagramId: 'moveit-pipeline',
        presenterNotes: {
          say: 'Walk left-to-right on the pipeline diagram: Target -> IK -> OMPL RRTConnect -> TOTG -> FollowJointTrajectory -> Hardware/Gazebo.',
          ask: 'What happens if moveit_controllers.yaml calls the controller "arm_ctrl" while ros2_controllers.yaml calls it "lite6_traj_controller"?',
        },
      },
      {
        id: 'p2-s40-terminal',
        kind: 'terminal',
        block: 'build',
        title: 'Launch MoveIt 2 Setup Assistant & Demo (Humble)',
        note: 'Prepared output. Verify on the lab machine. Checks MoveIt 2 packages on Ubuntu 22.04 and opens Setup Assistant + RViz demo.',
        steps: [
          {
            id: 'p2-s40-t1',
            command: 'ros2 launch moveit_setup_assistant setup_assistant.launch.py',
            plainMeaning: 'Opens the MoveIt 2 Setup Assistant wizard (UNVERIFIED minor Humble CLI flags — verify on lab PC).',
            output: '[INFO] [launch]: Default logging verbosity is set to INFO\n[INFO] [moveit_setup_assistant-1]: process started\n# GUI wizard opens: load URDF -> Self-Collisions -> Planning Groups -> Poses',
          },
          {
            id: 'p2-s40-t2',
            command: 'ros2 launch moveit2_tutorials demo.launch.py',
            plainMeaning: 'Launches the standard MoveIt 2 Humble Panda RViz demo (if tutorials pkg installed on lab machine).',
            output: '[INFO] [move_group-1]: MoveGroup context initialization complete\n[INFO] [rviz2-2]: MotionPlanning plugin ready — drag blue ball to test!',
          },
        ],
        presenterNotes: {
          say: 'Remind students every terminal card shows prepared output; always verify package install (ros-humble-moveit) on the lab machine.',
          ask: 'In Setup Assistant, which tab generates the Self-Collision Matrix automatically?',
        },
      },
      {
        id: 'p2-s40-code',
        kind: 'code',
        block: 'build',
        title: 'MoveIt 2 Controller Mapping YAML (Humble)',
        language: 'python',
        workspaceMode: 'ros2',
        code: `# config/moveit_controllers.yaml (ROS 2 Humble)
moveit_controller_manager: moveit_simple_controller_manager/MoveItSimpleControllerManager # Use simple action client

moveit_simple_controller_manager: # Maps MoveIt groups -> ros2_control actions
  controller_names:                 # List every active controller name
    - lite6_traj_controller         # Must match ros2_controllers.yaml exactly!

  lite6_traj_controller:            # Configuration block for our 6-DOF arm
    type: FollowJointTrajectory     # Standard ROS 2 arm trajectory action type
    action_ns: follow_joint_trajectory # Action suffix exposed by JointTrajectoryController
    default: true                   # Pick this controller automatically for matching joints
    joints:                         # Exact joint names from URDF in base-to-tip order
      - joint1                      # Base waist rotation
      - joint2                      # Shoulder pitch
      - joint3                      # Elbow pitch
      - joint4                      # Wrist roll 1
      - joint5                      # Wrist pitch
      - joint6                      # Wrist roll 2`,
        tryThis: 'Verify controller name and joints match your URDF and ros2_controllers.yaml on the lab PC.',
        presenterNotes: {
          say: 'Treat this YAML like a contract between MoveIt 2 (planner) and ros2_control (motors).',
          ask: 'What error happens if joint6 is misspelled as j6 in this YAML?',
        },
      },
      {
        id: 'p2-s40-exit',
        kind: 'exit',
        block: 'exit',
        title: 'Exit Ticket',
        question: 'Which two files describe a MoveIt 2 robot: one holds physical links/joints, and one holds planning groups and home poses?',
        answer: 'URDF holds links, joints, and inertia; SRDF holds planning groups, named poses, and self-collision rules.',
        presenterNotes: {
          say: 'Session 41 puts RViz goals, moveit_py, and failure logs in action.',
          ask: 'Which ROS 2 action connects MoveIt 2 to JointTrajectoryController? (FollowJointTrajectory)',
        },
      },
    ],
  },

  // ── SESSION 41 ─────────────────────────────────────────────────────────────
  {
    id: 'p2-s41',
    number: 41,
    title: 'MoveIt 2: Joint & Cartesian Goals + Debug Log',
    durationHours: 2,
    slides: [
      {
        id: 'p2-s41-map',
        kind: 'mindmap',
        block: 'mindmap',
        isRecap: false,
        title: "Today's Map",
        subtitle: 'Session 41 · MoveIt 2 Practice',
        centerLabel: 'Goals & Debug',
        presenterNotes: {
          say: 'Today we command both Joint Goals and Cartesian Goals, and diagnose the 3 real reasons MoveIt fails.',
          ask: 'Why can Cartesian straight-line moves fail even when both endpoints are inside reach?',
        },
        branches: [
          { id: 'p2s41-1', label: 'Joint vs Cartesian' },
          { id: 'p2s41-2', label: 'RViz MotionPlugin' },
          { id: 'p2s41-3', label: 'moveit_py Script' },
          { id: 'p2s41-4', label: 'Failure Triage' },
        ],
      },
      {
        id: 'p2-s41-moveitviz',
        kind: 'moveitviz',
        block: 'demo',
        title: 'Explore Joint vs Cartesian Goals & Real Failure Logs',
        caption: 'Compare Joint Goal vs Cartesian Straight Line, then click the 3 failure scenarios to read real MoveIt error codes.',
        presenterNotes: {
          say: 'Walk through every button slowly: show why Joint Goals curve in space while Cartesian Goals keep a straight line (like carrying a flat tray).',
          ask: 'Look at the Failure Log for "Start in Collision" — why did planning fail before moving 1 mm?',
        },
      },
      {
        id: 'p2-s41-code',
        kind: 'code',
        block: 'build',
        title: 'Command MoveIt 2 in Python (moveit_py Pattern)',
        language: 'python',
        workspaceMode: 'ros2',
        code: `import rclpy                                 # ROS 2 Python client library
from moveit.planning import MoveItPy         # MoveIt 2 Python API (verify pkg on Humble!)

rclpy.init()                                 # Start ROS 2 communications
moveit = MoveItPy(node_name="moveit_py_demo") # Connect MoveIt 2 planner node
arm = moveit.get_planning_component("lite6") # Select SRDF planning group name

arm.set_start_state_to_current_state()       # Read live /joint_states as start
arm.set_goal_state(configuration_name="home") # Pick named SRDF joint pose "home"
plan_result = arm.plan()                     # Ask OMPL to compute safe trajectory

if plan_result:                              # Execute ONLY if planning succeeded!
    moveit.execute(plan_result.trajectory, controllers=[]) # Send to ros2_control
rclpy.shutdown()                             # Cleanly close ROS 2 node`,
        tryThis: 'Swap configuration_name="home" for a goal pose after checking moveit_py availability on your Humble lab PC.',
        presenterNotes: {
          say: 'UNVERIFIED distro note: moveit_py landed in newer MoveIt 2 releases — verify ros-humble-moveit-py or source workspace on your lab PC before running.',
          ask: 'Why must we ALWAYS check "if plan_result:" before calling execute()?',
        },
      },
      {
        id: 'p2-s41-terminal',
        kind: 'terminal',
        block: 'build',
        title: 'Inspect Live Controllers & Planned Paths',
        note: 'Prepared output. Verify on the lab machine. Checks active ros2_control controllers and planned MoveIt trajectory topics.',
        steps: [
          {
            id: 'p2-s41-t1',
            command: 'ros2 control list_controllers',
            plainMeaning: 'Confirms JointTrajectoryController and joint_state_broadcaster are both active.',
            output: 'joint_state_broadcaster[joint_state_broadcaster/JointStateBroadcaster] active\nlite6_traj_controller[joint_trajectory_controller/JointTrajectoryController] active',
          },
          {
            id: 'p2-s41-t2',
            command: 'ros2 topic info /display_planned_path',
            plainMeaning: 'Checks that move_group is publishing preview trajectories for RViz2.',
            output: 'Type: moveit_msgs/msg/DisplayTrajectory\nPublisher count: 1\nSubscription count: 1',
          },
        ],
        presenterNotes: {
          say: 'First thing to run whenever RViz "Plan & Execute" hangs: ros2 control list_controllers!',
          ask: 'If lite6_traj_controller shows "inactive" or is missing, can MoveIt execute?',
        },
      },
      {
        id: 'p2-s41-exit',
        kind: 'exit',
        block: 'exit',
        title: 'Exit Ticket',
        question: 'RViz shows "START_STATE_IN_COLLISION" when you click Plan. Should you disable collision checking or move the arm safely out first?',
        answer: 'Inspect which two links or table objects overlap and gently jog/re-home out of collision — never turn off safety checks blindly.',
        presenterNotes: {
          say: 'Prepares everyone for uFactory Lite6 URDF + Simulation + Safety Gate in Session 42.',
          ask: 'When do we use a Cartesian Goal instead of a Joint Goal?',
        },
      },
    ],
  },

  // ── SESSION 42 ─────────────────────────────────────────────────────────────
  {
    id: 'p2-s42',
    number: 42,
    title: 'uFactory Lite6 URDF/XACRO, Simulation & Safety Gate',
    durationHours: 2,
    slides: [
      {
        id: 'p2-s42-map',
        kind: 'mindmap',
        block: 'mindmap',
        isRecap: false,
        title: "Today's Map",
        subtitle: 'Session 42 · Simulation First!',
        centerLabel: 'uFactory Lite6',
        presenterNotes: {
          say: 'Meet our real 6-DOF lab robot: uFactory Lite6. Today we master its URDF, XACRO, RViz/fake sim, and mandatory safety gate.',
          ask: 'Why do we test EVERY motion in simulation before powering the real steel arm?',
        },
        branches: [
          { id: 'p2s42-1', label: 'Lite6 Specs (m/rad)' },
          { id: 'p2s42-2', label: 'Link-Joint TF Tree' },
          { id: 'p2s42-3', label: 'Limits & Gripper' },
          { id: 'p2s42-4', label: 'Mandatory Safety' },
        ],
      },
      {
        id: 'p2-s42-tool',
        kind: 'tool',
        block: 'tool',
        title: 'uFactory Lite6 Arm Anatomy & Packages',
        toolName: 'Lite6 · 6 DOF · 440 mm Reach',
        whatItIs: 'Desktop 6-joint cobot (~440 mm max reach, ~600 g payload, parallel/vacuum gripper). Datasheet 243.3 mm base height = 0.2433 m in URDF.',
        whyUsed: 'Inside xarm_ros2 (Humble), xarm_description holds XACRO meshes/limits while xarm_moveit_config launches MoveIt 2 simulation first.',
        diagramId: 'dh-standard',
        presenterNotes: {
          say: 'Note: Part D (Lite6) was marked upcoming in the notes repo, so verify exact xarm_ros2 package/launch filenames on the lab workstation.',
          ask: 'What unit rule applies when copying 243.3 mm or ±360° from the Lite6 manual into URDF? (Meters and radians!)',
        },
      },
      {
        id: 'p2-s42-urdf',
        kind: 'urdf',
        block: 'build',
        title: 'Inspect Lite6 Link-Joint Hierarchy & TF Tree',
        viewMode: 'tf-tree',
        frames: [
          { id: 'world', name: 'world', linkType: 'static', xyz: '0 0 0' },
          { id: 'link_base', name: 'link_base', parentId: 'world', linkType: 'static', xyz: '0 0 0' },
          { id: 'link1', name: 'link1 (joint1 waist)', parentId: 'link_base', linkType: 'dynamic', xyz: '0 0 0.2433' },
          { id: 'link2', name: 'link2 (joint2 shoulder)', parentId: 'link1', linkType: 'dynamic' },
          { id: 'link3', name: 'link3 (joint3 elbow)', parentId: 'link2', linkType: 'dynamic' },
          { id: 'link4', name: 'link4 (joint4 forearm)', parentId: 'link3', linkType: 'dynamic' },
          { id: 'link5', name: 'link5 (joint5 wrist pitch)', parentId: 'link4', linkType: 'dynamic' },
          { id: 'link6', name: 'link6 (joint6 flange)', parentId: 'link5', linkType: 'dynamic' },
          { id: 'link_eef', name: 'link_eef / gripper', parentId: 'link6', linkType: 'static' },
        ],
        caption: 'Click any link in the Lite6 tree to verify parent-to-child joint order and gripper attachment.',
        presenterNotes: {
          say: 'Trace every joint from world -> link_base -> joint1..6 -> link_eef. Remind students to check actual Lite6 XACRO for exact joint limits.',
          ask: 'Where does the Lite6 gripper model attach in the XACRO hierarchy? (Attached as child of link6 / link_eef!)',
        },
      },
      {
        id: 'p2-s42-terminal',
        kind: 'terminal',
        block: 'build',
        title: 'Run Lite6 Simulation First in RViz2 & MoveIt 2',
        note: 'Prepared output. Verify on the lab machine. Launches simulated Lite6 in RViz2 with no real arm motion.',
        steps: [
          {
            id: 'p2-s42-t1',
            command: 'ros2 launch xarm_moveit_config lite6_moveit_fake.launch.py add_gripper:=true',
            plainMeaning: 'Starts fake ros2_control hardware + MoveIt 2 + RViz2 with Lite6 gripper (UNVERIFIED exact xarm_ros2 Humble flag — verify on lab PC!).',
            output: '[INFO] [move_group]: Ready to take commands for planning group lite6\n[INFO] [rviz2]: Loaded lite6 + lite6_gripper URDF/XACRO in fake simulation',
          },
          {
            id: 'p2-s42-t2',
            command: 'ros2 param get /robot_state_publisher robot_description | head -n 4',
            plainMeaning: 'Verifies compiled XACRO -> URDF xml loaded cleanly into ROS 2.',
            output: 'String value is: <?xml version="1.0" ?><robot name="UF_ROBOT">...',
          },
        ],
        presenterNotes: {
          say: 'Always verify xarm_ros2 launch names in your lab workspace with: ros2 pkg list | grep xarm.',
          ask: 'Why do we test add_gripper:=true inside RViz2 before commanding the real gripper?',
        },
      },
      {
        id: 'p2-s42-lab-safety',
        kind: 'lab',
        block: 'tool',
        title: 'Mandatory Pre-Hardware Safety Gate: Lite6 Robot Arm',
        labCategory: 'Lite6 Robot Arm',
        isDraft: false,
        safetyRule: 'NO real Lite6 arm motion is allowed until simulation passes cleanly AND all 5 lab safety checks below are verified by the instructor.',
        checklist: [
          'E-stop within arm reach: Physical emergency stop button is clear, tested, and one hand stays near it during every test.',
          'Reduced 10%–20% speed first: Never run first real trajectories at 100% speed — clamp velocity scaling to 0.10–0.20.',
          'Clear 440 mm workspace: Remove laptops, cables, water bottles, and hands outside the 440 mm reach bubble + table margin.',
          'Two-person rule (Driver + Spotter): Driver watches RViz/terminal; Spotter watches the physical arm and E-stop — zero solo runs.',
          'AI never commands real arm unsupervised: Never pipe unreviewed LLM/AI output straight to the real Lite6 without simulation + human approval.',
        ],
        presenterNotes: {
          say: 'Read every single one of these 5 safety rules aloud together before anyone touches the real Lite6 power switch.',
          ask: 'If a script works on 15% speed in RViz fake sim, who watches the physical arm while the Driver clicks Execute? (The Spotter!)',
        },
      },
      {
        id: 'p2-s42-exit',
        kind: 'exit',
        block: 'exit',
        title: 'Exit Ticket',
        question: 'A Lite6 CAD datasheet lists link Z offset = 243.3 mm and joint speed limit = 180 deg/s. What two numbers belong in your URDF?',
        answer: '0.2433 (meters) and 3.1416 (radians per second — pi rad/s).',
        presenterNotes: {
          say: 'Session 43 puts every pair through the rotating real-arm slots and Module 5 Ship It!',
          ask: 'What is the two-person rule for operating the real Lite6?',
        },
      },
    ],
  },

  // ── SESSION 43 ─────────────────────────────────────────────────────────────
  {
    id: 'p2-s43',
    number: 43,
    title: 'Real Lite6 Rotating Slots, Challenge & Ship Module 5',
    durationHours: 2,
    slides: [
      {
        id: 'p2-s43-map',
        kind: 'mindmap',
        block: 'mindmap',
        isRecap: false,
        title: "Today's Map",
        subtitle: 'Session 43 · Module 5 Capstone',
        centerLabel: 'Ship Module 5',
        presenterNotes: {
          say: 'Finale of Module 5! One real Lite6 arm means rotating 10-minute slots while the rest of the room runs the exact same task in MoveIt 2 sim.',
          ask: 'Why does the simulated class get the exact same trajectory experience as the live hardware pair?',
        },
        branches: [
          { id: 'p2s43-1', label: 'Rotating Arm Slots' },
          { id: 'p2s43-2', label: '15% Speed Check' },
          { id: 'p2s43-3', label: 'Pick & Place Loop' },
          { id: 'p2s43-4', label: 'Ship Module 5' },
        ],
      },
      {
        id: 'p2-s43-rotating-slots',
        kind: 'note',
        block: 'note',
        title: 'Rotating-Slot Lab Plan (1 Real Lite6 + Full-Class Sim)',
        category: 'Homework',
        lines: [
          'Track A (Real Arm · 10-min Pair Slots): 1 pair steps up as Driver + Spotter, passes the 5-rule safety check, runs MoveIt pick-over-box at 15% speed, then rotates out.',
          'Track B (Full Class · Equal Sim Task): Everyone else runs lite6_moveit_fake.launch.py in RViz2 with a virtual table box obstacle, timing collisions and Cartesian offsets.',
          'Equal Handoff Rule: Only pairs whose RViz2 simulation runs collision-free get green-lit for their real Lite6 hardware slot!',
        ],
        presenterNotes: {
          say: 'Keep a 10-minute timer per pair so every student drives AND spots the real Lite6 safely.',
          ask: 'What velocity scaling must Track A set before clicking Execute on the real arm? (0.10 to 0.20 / 15%!)',
        },
      },
      {
        id: 'p2-s43-challenge',
        kind: 'challenge',
        block: 'challenge',
        title: 'Module 5 Challenge: Safe Pick-Over-Box Trajectory',
        task: 'Write a safe MoveIt 2 Python launch/goal plan moving Lite6 from "home" -> hover above box -> pick target -> back to "home" at 0.15 velocity scale.',
        pairGoal: 'Pass Track B simulation in RViz2 first, then run your Track A real-arm slot with Spotter on E-stop.',
        hint: 'Add a table box to PlanningScene first, set max_velocity_scaling_factor = 0.15, and verify plan_result before execute().',
        starterLanguage: 'python',
        workspaceMode: 'ros2',
        starterCode: `# ROS 2 Humble MoveIt 2 pattern (verify moveit_py vs MoveGroup API on lab PC)
WAYPOINTS = ["home", "hover_left", "hover_right", "home"]
VELOCITY_SCALE = 0.15  # Mandatory 15% speed cap for first real runs!
# Check plan_result for each waypoint before executing`,
        modelSolution: `# ROS 2 Humble MoveIt 2 safe waypoint runner (run in lab workspace after sim pass)
import rclpy
from moveit.planning import MoveItPy

VELOCITY_SCALE = 0.15  # 15% speed cap for safety!
rclpy.init()
moveit = MoveItPy(node_name="lite6_safe_demo")
arm = moveit.get_planning_component("lite6")

for pose_name in ["home", "hover_left", "hover_right", "home"]:
    arm.set_start_state_to_current_state()
    arm.set_goal_state(configuration_name=pose_name)
    plan = arm.plan()
    if not plan:
        print(f"ABORT: planning failed for {pose_name}")
        break
    moveit.execute(plan.trajectory, controllers=[])
rclpy.shutdown()`,
        presenterNotes: {
          say: 'Students without moveit_py on Humble can run the exact same sequence interactively using RViz2 MotionPlanning named goals!',
          ask: 'Why did we break cleanly if ANY single waypoint fails to plan?',
        },
      },
      {
        id: 'p2-s43-ship',
        kind: 'ship',
        block: 'ship',
        title: 'Ship It: Paper 2 · Module 5',
        commitMessage: 'feat(p2-m5): 2-link/DH kinematics, numeric IK, PID, RRT/PRM, MoveIt 2 & Lite6 safety workflow',
        readmeLine: 'Paper 2 Module 5: Simulated and executed safe MoveIt 2 motion plans on a 6-DOF uFactory Lite6 arm.',
        recordingTip: 'Record 15 seconds showing RViz2 planning over a box obstacle + (optional) your 15%-speed real Lite6 slot.',
        linkedinDraft:
          'Completed Module 5 of Paper 2 (ROS 2): built 2-link/DH kinematics, Jacobian IK, PID tuning, RRT/PRM planners, and MoveIt 2 simulation-to-Lite6 workflows!',
        presenterNotes: {
          say: 'Huge milestone — students bridged math, simulation, planning, and real 6-DOF robotics hardware safely.',
          ask: 'Which part surprised you most: Jacobian singularities, PID gravity droop, or MoveIt 2 safety checks?',
        },
      },
      {
        id: 'p2-s43-recap',
        kind: 'mindmap',
        block: 'mindmap',
        isRecap: true,
        title: 'Master Mind-Map: Module 5 Recap',
        subtitle: 'Module 5 Complete · Manipulators & Motion Planning',
        centerLabel: 'Robot Arms',
        presenterNotes: {
          say: 'All 6 branches of Module 5 complete: FK -> IK -> Dynamics -> PID & Trajectories -> RRT/PRM -> MoveIt 2 & Lite6.',
          ask: 'Which branch would you explain first to a friend building their first robot arm?',
        },
        branches: [
          { id: 'p2m5r1', label: '2-Link & DH FK', sessionTag: 'S32-33' },
          { id: 'p2m5r2', label: 'Analytic & Num IK', sessionTag: 'S34-35' },
          { id: 'p2m5r3', label: 'Arm Dynamics', sessionTag: 'S36' },
          { id: 'p2m5r4', label: 'PID & Trajectories', sessionTag: 'S37-38' },
          { id: 'p2m5r5', label: 'RRT & PRM', sessionTag: 'S39' },
          { id: 'p2m5r6', label: 'MoveIt 2 & Lite6', sessionTag: 'S40-43' },
        ],
      },
    ],
  },
];
