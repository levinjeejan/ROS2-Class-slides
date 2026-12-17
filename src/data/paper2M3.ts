import { Module } from '../types/course';

export const PAPER2_MODULE_3: Module = {
  id: 'p2-m3',
  code: 'P2-M3',
  title: 'Fusion 360 — Mechanical Design for Robotics',
  sessionCountLabel: '7 Sessions · 14 Hours',
  sourceCredit: 'Notes by Levin Jeejan',
  sessions: [
    // ── SESSION 16 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s16',
      number: 16,
      title: 'Fusion 360 Interface, Z-Up & Units',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s16-master',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: 'Master Mind-Map',
          subtitle: 'Module 3 · Mechanical Design',
          centerLabel: 'Robot CAD',
          presenterNotes: {
            say: 'Before writing URDF or printing brackets, we design clean mechanical robot parts in Fusion 360.',
            ask: 'Why do CAD engineers care which axis points UP before drawing a single line?',
          },
          branches: [
            { id: 'p2m3-b1', label: 'Z-Up & Units', sessionTag: 'S16' },
            { id: 'p2m3-b2', label: 'Black Sketches', sessionTag: 'S17' },
            { id: 'p2m3-b3', label: '3D Operations', sessionTag: 'S18' },
            { id: 'p2m3-b4', label: 'Components & Joints', sessionTag: 'S19-20' },
            { id: 'p2m3-b5', label: 'Parameters (fx)', sessionTag: 'S21' },
            { id: 'p2m3-b6', label: 'Binary STL Export', sessionTag: 'S22' },
          ],
        },
        {
          id: 'p2-s16-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 16',
          centerLabel: 'CAD Workshop',
          presenterNotes: {
            say: 'Today we configure Fusion 360 once so every part lines up neatly with ROS 2 later.',
            ask: 'Who has ever imported a 3D model sideways into a simulator?',
          },
          branches: [
            { id: 'p2s16-1', label: 'Navigation & Cube' },
            { id: 'p2s16-2', label: 'Z-Up Axis' },
            { id: 'p2s16-3', label: 'mm Units' },
            { id: 'p2s16-4', label: 'History Timeline' },
          ],
        },
        {
          id: 'p2-s16-tool',
          kind: 'tool',
          block: 'tool',
          title: 'Autodesk Fusion 360',
          toolName: 'Fusion 360 (Parametric CAD)',
          distroBadge: 'CAD -> ROS 2 Pipeline',
          whatItIs: 'A parametric 3D CAD workspace with sketches, components, joints, and STL export.',
          whyUsed: 'Turns robot ideas into 3D-printable parts and clean ROS 2 meshes. (Check Autodesk license: Personal is hobby-only; paid training requires Education or Commercial.)',
          allowsMediaSlot: true,
          presenterNotes: {
            say: 'Remember: Fusion models in mm, ROS 2 uses m. Also remind labs to verify Autodesk Education/Commercial licensing before paid classes.',
            ask: 'What happens if you design in inches by mistake?',
          },
        },
        {
          id: 'p2-s16-theory',
          kind: 'theory',
          block: 'theory',
          title: 'Set Z-Up to Match ROS 2',
          inPlainWords: 'ROS 2 expects Z pointing UP and +X pointing forward nose-first.',
          thinkOfItLike: 'Agreeing which way is North on every treasure map before drawing roads.',
          robotExample: 'A LiDAR or rover exported Z-up drops cleanly onto Gazebo ground without tipping.',
          watchOut: 'Default Fusion sometimes uses Y-up—switch Preferences -> Default modeling orientation to Z up!',
          diagramId: 'fusion-z-up',
          presenterNotes: {
            say: 'Check Preferences once on day one so students never fight rotated meshes in Module 4.',
            ask: 'In ROS 2 REP-103, what color is X, Y, and Z? (Red X, Green Y, Blue Z)',
          },
        },
        {
          id: 'p2-s16-fusion',
          kind: 'fusion',
          block: 'build',
          title: 'Day-One Workspace Setup',
          allowsMediaSlot: true,
          steps: [
            {
              id: 'fs16-1',
              action: 'Set Z-Up Orientation',
              detail: 'Open Preferences -> General -> Default modeling orientation -> Z up.',
            },
            {
              id: 'fs16-2',
              action: 'Check Document Units',
              detail: 'Expand Document Settings in Browser -> confirm Units = mm.',
            },
            {
              id: 'fs16-3',
              action: 'Test ViewCube & Timeline',
              detail: 'Click Home on the ViewCube and confirm Capture Design History is on at the bottom.',
            },
          ],
          presenterNotes: {
            say: 'Use the right-hand screenshot slot in Edit mode to paste your lab’s Fusion toolbar screenshot.',
            ask: 'Why do we keep Design History Timeline turned ON?',
          },
        },
        {
          id: 'p2-s16-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'Which axis should point UP in Fusion 360 to match ROS 2 REP-103?',
          answer: 'Z up (+Z skyward, +X nose forward, +Y left).',
          presenterNotes: {
            say: 'Quick check before leaving.',
            ask: 'What unit do we model with in Fusion? (millimeters)',
          },
        },
      ],
    },

    // ── SESSION 17 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s17',
      number: 17,
      title: '2D Sketching & Black Constraints',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s17-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 17',
          centerLabel: '2D Sketches',
          presenterNotes: {
            say: 'Every 3D robot part starts as a flat 2D drawing. Blue lines are loose; black lines are locked.',
            ask: 'What happens if you resize a part whose sketch lines are still blue?',
          },
          branches: [
            { id: 'p2s17-1', label: 'Center Origin' },
            { id: 'p2s17-2', label: 'Dimensions (D)' },
            { id: 'p2s17-3', label: 'Constraints' },
            { id: 'p2s17-4', label: 'Blue vs Black' },
          ],
        },
        {
          id: 'p2-s17-theory',
          kind: 'theory',
          block: 'theory',
          title: 'Blue (Loose) vs Black (Locked)',
          inPlainWords: 'A sketch turns solid black only when position and every size are locked.',
          thinkOfItLike: 'Blue lines are furniture on wheels; black lines are bolted to the floor.',
          robotExample: 'Centering a chassis rectangle on the Origin keeps left/right wheels symmetrical.',
          watchOut: 'Never click Finish Sketch while lines are still blue—drag a corner to see what moves!',
          diagramId: 'sketch-constraints',
          presenterNotes: {
            say: 'Teach students the wiggle test: grab any blue line and drag it to discover what constraint is missing.',
            ask: 'Which keyboard shortcut adds an exact millimeter dimension? (D)',
          },
        },
        {
          id: 'p2-s17-fusion',
          kind: 'fusion',
          block: 'build',
          title: 'Sketch a Locked Chassis Plate',
          allowsMediaSlot: true,
          steps: [
            {
              id: 'fs17-1',
              action: 'Create Sketch on XY Plane',
              detail: 'Click Create Sketch -> select the flat bottom XY ground plane.',
            },
            {
              id: 'fs17-2',
              action: 'Draw Center Rectangle',
              detail: 'Create -> Rectangle -> Center Rectangle snapped at (0, 0, 0).',
            },
            {
              id: 'fs17-3',
              action: 'Dimension (D) to Turn Black',
              detail: 'Press D, set width 120 mm and depth 80 mm until every edge turns black.',
            },
          ],
          presenterNotes: {
            say: 'Center Rectangle snapped to (0,0,0) saves 4 constraints in one click.',
            ask: 'Why did snapping to (0,0,0) lock the rectangle position automatically?',
          },
        },
        {
          id: 'p2-s17-challenge',
          kind: 'challenge',
          block: 'challenge',
          title: 'Pair Challenge: 4 Bolt Holes (All Black)',
          task: 'Add four 3.4 mm M3 mounting holes inside the 120 x 80 mm sketch, spaced 10 mm from each edge, with zero blue lines left.',
          pairGoal: 'Use Equal (=) and Construction lines or Dimensions so every circle turns black.',
          hint: 'Set one hole diameter to 3.4 mm and use the Equal constraint on the other three.',
          modelSolution: '1. Draw 4 circles near corners.\n2. Dimension 1 circle = 3.4 mm; apply Equal constraint to the other 3.\n3. Dimension X/Y offsets 10 mm from outer edges.\n4. Confirm all 4 circles turn black.',
          presenterNotes: {
            say: 'Using Equal (=) instead of typing 3.4 four times means one edit updates every bolt hole.',
            ask: 'Why 3.4 mm for an M3 bolt instead of 3.0 mm? (3D printer tolerance clearance!)',
          },
        },
        {
          id: 'p2-s17-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'One corner of your sketch is still blue even after typing width and height. How do you find why?',
          answer: 'Drag the blue point/line—the direction it moves shows the missing constraint or distance to Origin.',
          presenterNotes: {
            say: 'The drag test is a CAD superpower.',
            ask: 'What color tells you a sketch is fully defined? (Black)',
          },
        },
      ],
    },

    // ── SESSION 18 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s18',
      number: 18,
      title: '3D Modeling: Extrude, Revolve, Sweep & Loft',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s18-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 18',
          centerLabel: '2D to 3D',
          presenterNotes: {
            say: 'Four core 3D tools build almost every robot part you will ever print or simulate.',
            ask: 'Which tool spins a wheel cross-section 360 degrees?',
          },
          branches: [
            { id: 'p2s18-1', label: 'Extrude (E)' },
            { id: 'p2s18-2', label: 'Revolve' },
            { id: 'p2s18-3', label: 'Sweep & Loft' },
            { id: 'p2s18-4', label: 'Fillet & Chamfer' },
          ],
        },
        {
          id: 'p2-s18-theory',
          kind: 'theory',
          block: 'theory',
          title: 'Four 3D Machines',
          inPlainWords: 'Extrude pushes flat; Revolve spins; Sweep follows a curve; Loft blends shapes.',
          thinkOfItLike: 'Cookie cutter (Extrude), pottery wheel (Revolve), snake path (Sweep), funnel blend (Loft).',
          robotExample: 'Extrude chassis plates, Revolve wheel rims, Sweep wire tubes, Loft sensor towers.',
          watchOut: 'Check Operation mode (New Body vs Join vs Cut) before clicking OK!',
          diagramId: 'fusion-3d-ops',
          presenterNotes: {
            say: 'The exact analogies from the notes: cookie cutter, clay pot spinning wheel, snake path, blending shapes.',
            ask: 'Which operation carves a hole through an existing plate? (Cut)',
          },
        },
        {
          id: 'p2-s18-fusion',
          kind: 'fusion',
          block: 'build',
          title: 'Build a Wheel Hub & Rounded Plate',
          allowsMediaSlot: true,
          steps: [
            {
              id: 'fs18-1',
              action: 'Extrude (E) Base Plate',
              detail: 'Select closed chassis profile -> Extrude 5 mm thick -> Join or New Component.',
            },
            {
              id: 'fs18-2',
              action: 'Revolve a 50 mm Wheel',
              detail: 'Sketch half wheel profile + centerline -> Create -> Revolve 360 deg.',
            },
            {
              id: 'fs18-3',
              action: 'Fillet (F) Sharp Corners',
              detail: 'Press F, pick 4 outer vertical plate edges, set 6 mm radius for safety.',
            },
          ],
          presenterNotes: {
            say: 'Remind students: Fillet rounds corners (stronger 3D prints); Chamfer bevels edges at 45 deg.',
            ask: 'Why do rounded corners print better and hurt hands less than sharp 90-degree corners?',
          },
        },
        {
          id: 'p2-s18-challenge',
          kind: 'challenge',
          block: 'challenge',
          title: 'Pair Challenge: Sweep or Loft Sensor Clip',
          task: 'Model either a 40 mm Lofted sensor tower (square base to round top) or a Swept 10 mm cable clip.',
          pairGoal: 'Show two closed sketches on offset planes (Loft) or a profile + path (Sweep).',
          hint: 'Construct -> Offset Plane creates the second flat drawing surface above the base.',
          modelSolution: '1. Create bottom 40x40 mm square sketch.\n2. Construct -> Offset Plane +40 mm up.\n3. Draw 24 mm circle centered on top plane.\n4. Create -> Loft between square and circle.',
          presenterNotes: {
            say: 'Offset Plane is the key unlock for multi-level robot brackets.',
            ask: 'Can Sweep work without a path sketch? (No—Sweep needs both profile and path.)',
          },
        },
        {
          id: 'p2-s18-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'Which 3D tool turns a flat half-profile around a centerline into a round robot wheel?',
          answer: 'Revolve.',
          presenterNotes: {
            say: 'Quick recall check.',
            ask: 'What about blending a square bottom into a round LiDAR ring? (Loft)',
          },
        },
      ],
    },

    // ── SESSION 19 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s19',
      number: 19,
      title: 'Components, Grounding & Assemblies',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s19-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 19',
          centerLabel: 'Components',
          presenterNotes: {
            say: 'Rule #1 of Fusion robotics: never model a whole robot as loose Bodies. Use Components!',
            ask: 'What goes wrong if base and wheels are fused into one single Body?',
          },
          branches: [
            { id: 'p2s19-1', label: 'Body vs Component' },
            { id: 'p2s19-2', label: 'Ground base_link' },
            { id: 'p2s19-3', label: 'Activate Dot' },
            { id: 'p2s19-4', label: 'ROS Naming' },
          ],
        },
        {
          id: 'p2-s19-theory',
          kind: 'theory',
          block: 'theory',
          title: 'Bodies vs Components',
          inPlainWords: 'A Body is just a shape; a Component is an independent robot part with its own origin.',
          thinkOfItLike: 'Frozen clay lump (Bodies) vs snap-together Lego bricks (Components).',
          robotExample: 'base_link, wheel_left, wheel_right, and lidar_mount each become one Component.',
          watchOut: 'Only Components can take Joints and spin independently in URDF!',
          diagramId: 'components-vs-bodies',
          presenterNotes: {
            say: 'Also highlight the Activate radio button in the Fusion Browser tree—always activate the component you are editing!',
            ask: 'What happens if you forget to click Ground on base_link?',
          },
        },
        {
          id: 'p2-s19-fusion',
          kind: 'fusion',
          block: 'build',
          title: 'Build Clean ROS-Ready Components',
          allowsMediaSlot: true,
          steps: [
            {
              id: 'fs19-1',
              action: 'Create Named Component',
              detail: 'Assemble -> New Component -> name it base_link (lowercase_snake_case).',
            },
            {
              id: 'fs19-2',
              action: 'Ground the Base',
              detail: 'Right-click base_link in the Browser -> Ground so the chassis never floats away.',
            },
            {
              id: 'fs19-3',
              action: 'Add Wheel Components',
              detail: 'Activate top root assembly -> create wheel_left and wheel_right Components.',
            },
          ],
          presenterNotes: {
            say: 'Warn against spaces or uppercase in Component names ("Wheel Left v2")—use wheel_left so URDF meshes never break.',
            ask: 'Why activate the root assembly before creating a sibling component? (Avoids accidental nesting!)',
          },
        },
        {
          id: 'p2-s19-challenge',
          kind: 'challenge',
          block: 'challenge',
          title: 'Pair Challenge: Clean Browser Tree',
          task: 'Organize your robot into 4 named Components (base_link, wheel_left, wheel_right, lidar_mount) with base_link grounded.',
          pairGoal: 'Check no loose Bodies sit outside Components and every Origin matches its part.',
          hint: 'Right-click any stray Body -> Create Components from Bodies.',
          modelSolution: 'Browser shows:\n- base_link (Pinned/Grounded)\n- wheel_left\n- wheel_right\n- lidar_mount',
          presenterNotes: {
            say: 'Inspect pairs’ Browser trees—neat CAD trees make Module 4 painless.',
            ask: 'How do you spot a grounded Component in the Browser? (The little pushpin icon)',
          },
        },
        {
          id: 'p2-s19-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'Why must a spinning robot wheel be a Component instead of a Body?',
          answer: 'Only Components have their own local Origin and can connect with Fusion Joints and URDF links.',
          presenterNotes: {
            say: 'Rule #1 of Fusion robotics.',
            ask: 'Which component should always be Grounded? (base_link)',
          },
        },
      ],
    },

    // ── SESSION 20 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s20',
      number: 20,
      title: 'Joints (J) & Mapping to URDF',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s20-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 20',
          centerLabel: 'Fusion Joints',
          presenterNotes: {
            say: 'Today we snap wheels onto our grounded chassis and watch them spin cleanly before writing URDF.',
            ask: 'Which component do you click FIRST when creating a Joint in Fusion: the moving child or grounded parent?',
          },
          branches: [
            { id: 'p2s20-1', label: 'Child First (J)' },
            { id: 'p2s20-2', label: '7 Joint Types' },
            { id: 'p2s20-3', label: 'URDF Mapping' },
            { id: 'p2s20-4', label: 'Motion Test' },
          ],
        },
        {
          id: 'p2-s20-theory',
          kind: 'theory',
          block: 'theory',
          title: 'Fusion Joints -> URDF Joints',
          inPlainWords: 'Fusion Joints snap Components together and match URDF motion types almost 1-to-1.',
          thinkOfItLike: 'Snapping a Lego wheel axle onto a car chassis brick so it only spins around one pin.',
          robotExample: 'Rigid -> fixed · Revolute -> continuous/revolute · Slider -> prismatic.',
          watchOut: 'Fusion Ball/Planar joints have NO direct single-joint URDF tag—split or avoid them!',
          diagramId: 'fusion-joints-urdf',
          presenterNotes: {
            say: 'Emphasize that Revolute without limits becomes "continuous" for wheels in URDF.',
            ask: 'Which URDF joint type matches a Fusion Slider rail? (prismatic)',
          },
        },
        {
          id: 'p2-s20-fusion',
          kind: 'fusion',
          block: 'build',
          title: 'Snap a Wheel With Joint (J)',
          allowsMediaSlot: true,
          steps: [
            {
              id: 'fs20-1',
              action: 'Pick Moving Child First',
              detail: 'Press J -> click the center Joint Origin on wheel_left first (Component 1).',
            },
            {
              id: 'fs20-2',
              action: 'Snap to Chassis Axle',
              detail: 'Click the matching axle Joint Origin on base_link (Component 2).',
            },
            {
              id: 'fs20-3',
              action: 'Choose Motion -> Revolute',
              detail: 'In Motion tab choose Revolute, verify spin axis, and click Animate preview.',
            },
          ],
          presenterNotes: {
            say: 'Child moves to Parent! Clicking base_link first tries to teleport the whole robot to the wheel.',
            ask: 'How do you make sure the wheel rotates around its axle axis and not sideways?',
          },
        },
        {
          id: 'p2-s20-urdf-preview',
          kind: 'urdf',
          block: 'demo',
          title: 'How This Becomes a URDF Joint',
          viewMode: 'joint-sim',
          jointConfig: {
            parentName: 'base_link',
            childName: 'wheel_left',
            jointName: 'wheel_left_joint',
            jointType: 'continuous',
            originXyz: '0 0.12 -0.02',
            originRpy: '0 0 0',
            axis: '0 1 0',
          },
          caption: 'Drag the slider or click Animate—this is the exact joint Module 4 writes in XML.',
          presenterNotes: {
            say: 'Bridge Module 3 CAD straight into Module 4 URDF right here!',
            ask: 'Notice axis="0 1 0" (Y-axis) for a wheel rolling forward along +X!',
          },
        },
        {
          id: 'p2-s20-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'When adding a Joint between wheel_left and grounded base_link, which one should you select first?',
          answer: 'wheel_left (the moving child) first, then base_link (the grounded parent).',
          presenterNotes: {
            say: 'Child-to-parent order prevents giant assembly jumps.',
            ask: 'What happens if you drag a wheel with the mouse and it moves freely without spinning?',
          },
        },
      ],
    },

    // ── SESSION 21 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s21',
      number: 21,
      title: 'Parametric Modeling (fx) & 3D Printer Lab',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s21-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 21',
          centerLabel: 'Smart Sizing',
          presenterNotes: {
            say: 'What if your real motors arrive 10 mm wider than planned? User Parameters fix the whole robot in 5 seconds.',
            ask: 'Ever have to redraw 12 sketches just because one wheel size changed?',
          },
          branches: [
            { id: 'p2s21-1', label: 'User Parameters' },
            { id: 'p2s21-2', label: 'Math Expressions' },
            { id: 'p2s21-3', label: 'Resize Test' },
            { id: 'p2s21-4', label: '3D Printer Safety' },
          ],
        },
        {
          id: 'p2-s21-theory',
          kind: 'theory',
          block: 'theory',
          title: 'User Parameters (fx Recipe Table)',
          inPlainWords: 'Name key sizes once in Modify -> Change Parameters and link sketches to them.',
          thinkOfItLike: 'Python variables for 3D geometry: change wheel_d = 80 to 100 and everything updates.',
          robotExample: 'chassis_w, chassis_l, wheel_d, and wall_t drive every sketch and extrude.',
          watchOut: 'Always include units (mm) or unitless rules cleanly when multiplying dimensions!',
          diagramId: 'parametric-fx',
          presenterNotes: {
            say: 'Connect this straight back to Python variables from Paper 1 Module 1!',
            ask: 'Why can typing chassis_w / 2 cleanly center features?',
          },
        },
        {
          id: 'p2-s21-fusion',
          kind: 'fusion',
          block: 'build',
          title: 'Link wheel_diameter (80 mm -> 100 mm)',
          allowsMediaSlot: true,
          steps: [
            {
              id: 'fs21-1',
              action: 'Open Change Parameters',
              detail: 'Modify -> Change Parameters -> click + User Parameter -> wheel_diameter = 80 mm.',
            },
            {
              id: 'fs21-2',
              action: 'Use Parameter in Sketch',
              detail: 'Double-click wheel circle dimension -> type wheel_diameter instead of 80.',
            },
            {
              id: 'fs21-3',
              action: 'Test Live Resize',
              detail: 'Change wheel_diameter from 80 to 100 mm and verify wheel + clearance resize cleanly.',
            },
          ],
          presenterNotes: {
            say: 'Have pairs run a resize stress-test (+20% and -20%) to catch fragile sketches early.',
            ask: 'What warning color in the Timeline tells you a parametric edit broke a feature? (Yellow/Red)',
          },
        },
        {
          id: 'p2-s21-lab-print',
          kind: 'lab',
          block: 'tool',
          isDraft: true,
          title: 'In the Lab: 3D Printing Robot Parts',
          labCategory: '3D Printing',
          safetyRule: 'Never touch a heated 200°C nozzle or 60°C print bed; wait for cool-down before scraping.',
          checklist: [
            'Check wall thickness >= 2.4 mm and M3 hole clearance >= 3.4 mm before slicing.',
            'Verify flat bottom face rests flush on slicer bed with zero overhangs > 45 deg.',
            'Stay clear of moving belts and pinch points during bed leveling.',
          ],
          allowsMediaSlot: true,
          presenterNotes: {
            say: 'Draft safety slide for the physical 3D printer lab.',
            ask: 'Why do we add 0.3–0.4 mm tolerance to printed bolt holes?',
          },
        },
        {
          id: 'p2-s21-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'Why are User Parameters better than typing raw numbers like 80 and 120 in sketches?',
          answer: 'One edit in the Parameters table resizes connected sketches, extrudes, and clearances safely.',
          presenterNotes: {
            say: 'Variables in Python, variables in CAD!',
            ask: 'Where is Change Parameters located in Fusion? (Modify menu)',
          },
        },
      ],
    },

    // ── SESSION 22 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s22',
      number: 22,
      title: 'Exporting Binary STL & Mass Properties',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s22-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 22',
          centerLabel: 'STL to ROS 2',
          presenterNotes: {
            say: 'Final session of Module 3! We export lightweight Binary STLs per Component and fix the 1000x scale trap.',
            ask: 'Why do ROS 2 engineers sometimes see a 200-meter skyscraper robot in RViz2?',
          },
          branches: [
            { id: 'p2s22-1', label: 'Per-Link Export' },
            { id: 'p2s22-2', label: 'Binary STL' },
            { id: 'p2s22-3', label: '0.001 Scale Rule' },
            { id: 'p2s22-4', label: 'Mass & Inertia' },
          ],
        },
        {
          id: 'p2-s22-theory',
          kind: 'theory',
          block: 'theory',
          title: 'The 0.001 Scale Rule (mm -> m)',
          inPlainWords: 'Fusion exports STL numbers in millimeters, while ROS 2 reads them as meters.',
          thinkOfItLike: 'Reading "200" on a ruler as 200 meters instead of 200 millimeters—1000x too giant!',
          robotExample: 'Always set scale="0.001 0.001 0.001" inside URDF <mesh> tags (or export in meters).',
          watchOut: 'Never export the whole assembly as ONE STL—export EACH Component separately!',
          diagramId: 'stl-meter-scale',
          presenterNotes: {
            say: 'Also point out Binary STL vs ASCII STL—Binary is 5x smaller and loads fast in RViz2/Gazebo.',
            ask: 'Where can you read exact part mass and inertia inside Fusion? (Right-click Component -> Properties)',
          },
        },
        {
          id: 'p2-s22-fusion',
          kind: 'fusion',
          block: 'build',
          title: 'Export Each Component as Binary STL',
          allowsMediaSlot: true,
          steps: [
            {
              id: 'fs22-1',
              action: 'Right-Click ONE Component',
              detail: 'Right-click base_link (never root!) -> Save As Mesh.',
            },
            {
              id: 'fs22-2',
              action: 'Pick Binary STL & Millimeters',
              detail: 'Format: STL (Binary), Unit Type: Millimeter, Refinement: Medium.',
            },
            {
              id: 'fs22-3',
              action: 'Check Mass Properties',
              detail: 'Right-click Component -> Properties -> note Mass (kg) for Module 4 URDF.',
            },
          ],
          presenterNotes: {
            say: 'Tell students to save meshes as base_link.stl, wheel_left.stl, wheel_right.stl, lidar_mount.stl.',
            ask: 'Why choose Medium refinement instead of Ultra-High for Gazebo collision/visual meshes?',
          },
        },
        {
          id: 'p2-s22-code',
          kind: 'code',
          block: 'build',
          title: 'How Module 4 Loads Your STL Mesh',
          language: 'xml',
          workspaceMode: 'ros2',
          code: `<link name="base_link">               <!-- One rigid robot body part -->
  <visual>                             <!-- What RViz2 and Gazebo draw -->
    <geometry>                         <!-- 3D shape container -->
      <mesh filename="package://my_bot_description/meshes/base_link.stl"
            scale="0.001 0.001 0.001"/> <!-- Shrink mm CAD export into meters -->
    </geometry>
  </visual>
</link>`,
          tryThis: 'Change scale to "0.002 0.002 0.002" to imagine what happens when scale mismatches.',
          presenterNotes: {
            say: 'Preview of next module: this 5-line XML tag drops their CAD part directly into ROS 2.',
            ask: 'What happens if you keep scale="1 1 1" on a millimeter STL?',
          },
        },
        {
          id: 'p2-s22-ship',
          kind: 'ship',
          block: 'ship',
          title: 'Ship Module 3',
          commitMessage: 'feat(m3): export parametric two-wheel robot binary STLs for ROS 2',
          readmeLine: 'Parametric Fusion 360 chassis, wheels, and sensor mount exported as Z-up Binary STLs.',
          recordingTip: 'Record 15s orbiting your Fusion assembly and spinning the Revolute wheels.',
          linkedinDraft: 'Completed Module 3: designed a parametric two-wheel robot in Fusion 360 with Revolute joints and ROS-ready Binary STLs.',
          presenterNotes: {
            say: 'Celebrate finishing mechanical CAD! Next module we bring these meshes alive in URDF and Gazebo.',
            ask: 'Keep those .stl files in a safe folder ready for Module 4!',
          },
        },
        {
          id: 'p2-s22-recap',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: true,
          title: 'Master Mind-Map: Recap',
          subtitle: 'Module 3 Complete · Ready for Module 4 (Simulation)',
          centerLabel: 'Robot CAD',
          presenterNotes: {
            say: 'All six mechanical design skills are green! Next up: URDF, TF2, Gazebo Fortress, and ros2_control.',
            ask: 'Which CAD habit saved you the most rework?',
          },
          branches: [
            { id: 'p2m3-r1', label: 'Z-Up & Units', sessionTag: 'S16' },
            { id: 'p2m3-r2', label: 'Black Sketches', sessionTag: 'S17' },
            { id: 'p2m3-r3', label: '3D Operations', sessionTag: 'S18' },
            { id: 'p2m3-r4', label: 'Components & Joints', sessionTag: 'S19-20' },
            { id: 'p2m3-r5', label: 'Parameters (fx)', sessionTag: 'S21' },
            { id: 'p2m3-r6', label: 'Binary STL Export', sessionTag: 'S22' },
          ],
        },
      ],
    },
  ],
};
