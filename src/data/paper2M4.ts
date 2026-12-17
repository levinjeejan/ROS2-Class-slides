import { Module } from '../types/course';

export const PAPER2_MODULE_4: Module = {
  id: 'p2-m4',
  code: 'P2-M4',
  title: 'Robot Modeling & Simulation in ROS 2',
  sessionCountLabel: '9 Sessions · 18 Hours',
  sourceCredit: 'Notes by Levin Jeejan',
  sessions: [
    // ── SESSION 23 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s23',
      number: 23,
      title: 'URDF: Links, Joints & <origin>',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s23-master',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: 'Master Mind-Map',
          subtitle: 'Module 4 · Describe -> Frames -> Simulate -> Control',
          centerLabel: 'Sim & Control',
          presenterNotes: {
            say: 'Module 4 connects everything: CAD meshes -> URDF/XACRO -> TF2 frames -> Gazebo Fortress -> ros2_control.',
            ask: 'Why simulate in Gazebo before powering real lithium batteries and motors?',
          },
          branches: [
            { id: 'p2m4-b1', label: 'URDF & Inertia', sessionTag: 'S23-24' },
            { id: 'p2m4-b2', label: 'XACRO & RViz2', sessionTag: 'S25' },
            { id: 'p2m4-b3', label: 'TF2 Frames', sessionTag: 'S26' },
            { id: 'p2m4-b4', label: 'Gazebo & Bridge', sessionTag: 'S27' },
            { id: 'p2m4-b5', label: 'Worlds & Sensors', sessionTag: 'S28' },
            { id: 'p2m4-b6', label: 'ros2_control Lab', sessionTag: 'S29-31' },
          ],
        },
        {
          id: 'p2-s23-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 23',
          centerLabel: 'URDF Blueprint',
          presenterNotes: {
            say: 'URDF explains your physical robot shape to ROS 2 as a parent-child family tree.',
            ask: 'What two XML tags build every robot skeleton?',
          },
          branches: [
            { id: 'p2s23-1', label: '<link> & <joint>' },
            { id: 'p2s23-2', label: 'origin xyz rpy' },
            { id: 'p2s23-3', label: '6 Joint Types' },
            { id: 'p2s23-4', label: 'check_urdf' },
          ],
        },
        {
          id: 'p2-s23-theory',
          kind: 'theory',
          block: 'theory',
          title: 'The URDF Link-Joint Sandwich',
          inPlainWords: 'Every URDF robot is rigid Links (bones) connected by Joints (hinges).',
          thinkOfItLike: 'Skeleton bones (<link>) held together by elbows and hinges (<joint>).',
          robotExample: 'base_link -> lidar_joint (fixed) -> lidar_link.',
          watchOut: 'Never create circular loops in URDF—it must be a clean tree with one root!',
          diagramId: 'urdf-sandwich',
          presenterNotes: {
            say: '6 joint types: fixed, continuous, revolute, prismatic, floating, planar.',
            ask: 'Which joint type spins forever with no angle stop—ideal for wheels? (continuous)',
          },
        },
        {
          id: 'p2-s23-urdf-sim',
          kind: 'urdf',
          block: 'demo',
          title: 'Interactive Joint & <origin> Explorer',
          viewMode: 'joint-sim',
          jointConfig: {
            parentName: 'base_link',
            childName: 'arm_link',
            jointName: 'arm_joint',
            jointType: 'revolute',
            originXyz: '0.10 0.0 0.08',
            originRpy: '0 0 0',
            axis: '0 0 1',
          },
          caption: 'Drag the slider or click Animate to test how <origin> and <axis> move the child link.',
          presenterNotes: {
            say: 'Point out rpy is Roll, Pitch, Yaw in RADIANS (3.14159 = 180 deg, 1.5708 = 90 deg).',
            ask: 'What does origin xyz="0.10 0.0 0.08" mean? (10 cm forward, 8 cm up)',
          },
        },
        {
          id: 'p2-s23-code',
          kind: 'code',
          block: 'build',
          title: 'Minimal Two-Link URDF (tiny_bot.urdf)',
          language: 'xml',
          workspaceMode: 'ros2',
          code: `<robot name="tiny_bot">                           <!-- Top robot wrapper -->
  <link name="base_link">                           <!-- Rigid chassis body -->
    <visual><geometry><box size="0.4 0.3 0.1"/></geometry></visual> <!-- 40x30x10 cm box -->
  </link>                                           <!-- End chassis link -->
  <link name="lidar_link">                          <!-- Rigid LiDAR puck body -->
    <visual><geometry><cylinder radius="0.04" length="0.05"/></geometry></visual> <!-- Puck size -->
  </link>                                           <!-- End LiDAR link -->
  <joint name="lidar_joint" type="fixed">           <!-- Bolted hinge (0 spin) -->
    <parent link="base_link"/>                      <!-- Attached onto chassis -->
    <child link="lidar_link"/>                      <!-- Sensor sits on top -->
    <origin xyz="0.10 0.0 0.08" rpy="0 0 0"/>       <!-- 10 cm front, 8 cm up -->
  </joint>                                          <!-- End fixed joint -->
</robot>                                            <!-- End URDF file -->`,
          tryThis: 'Change xyz="0.10 0.0 0.08" to "0.15 0.0 0.10" and re-run check_urdf tiny_bot.urdf.',
          presenterNotes: {
            say: 'Every line here teaches 80% of URDF syntax.',
            ask: 'What units are box size="0.4 0.3 0.1"? (Meters!)',
          },
        },
        {
          id: 'p2-s23-terminal',
          kind: 'terminal',
          block: 'build',
          title: 'Validate XML With check_urdf',
          note: 'Prepared output. Verify on the lab machine.',
          steps: [
            {
              id: 'p2s23-t1',
              command: 'check_urdf tiny_bot.urdf',
              output: 'robot name is: tiny_bot\n---------- Successfully Parsed XML ---------------\nroot Link: base_link has 1 child(ren)\n    child(1): lidar_link',
              plainMeaning: 'Catches missing closing tags, loops, or broken parent links before launch.',
            },
          ],
          presenterNotes: {
            say: 'Install liburdfdom-tools if check_urdf is not yet installed.',
            ask: 'Why run check_urdf before opening RViz2 or Gazebo?',
          },
        },
        {
          id: 'p2-s23-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'You want a LiDAR bolted rigidly 10 cm forward and 8 cm up on base_link. Which joint type do you pick?',
          answer: 'type="fixed" with <origin xyz="0.10 0.0 0.08" rpy="0 0 0"/>.',
          presenterNotes: {
            say: 'Quick sanity check before Session 24.',
            ask: 'What happens if you use degrees like rpy="0 0 90" instead of radians? (Huge spin!)',
          },
        },
      ],
    },

    // ── SESSION 24 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s24',
      number: 24,
      title: 'Visual, Collision, Inertia & RViz2 Display',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s24-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 24',
          centerLabel: '3 Link Layers',
          presenterNotes: {
            say: 'Why does a robot show up in RViz2 yet fall through the floor in Gazebo? Missing collision & inertia.',
            ask: 'What three jobs does every physical link perform?',
          },
          branches: [
            { id: 'p2s24-1', label: 'Visual Skin' },
            { id: 'p2s24-2', label: 'Collision Box' },
            { id: 'p2s24-3', label: 'Inertial Mass' },
            { id: 'p2s24-4', label: 'RViz2 + GUI' },
          ],
        },
        {
          id: 'p2-s24-theory',
          kind: 'theory',
          block: 'theory',
          title: 'Three Layers Inside Every Link',
          inPlainWords: 'Each <link> separates looks (<visual>), bump shell (<collision>), and weight (<inertial>).',
          thinkOfItLike: 'Pretty party outfit (visual), cardboard bump shield (collision), heavy clay core (inertial).',
          robotExample: 'Use detailed Fusion STL for <visual> and a simple box/cylinder for fast <collision>.',
          watchOut: 'Never leave <inertial> zero or missing—Gazebo drops or explodes weightless links!',
          diagramId: 'urdf-tags',
          presenterNotes: {
            say: 'Same analogy from Notes by Levin Jeejan: party outfit, cardboard bump shield, heavy clay core.',
            ask: 'Why use a simple cylinder for wheel <collision> instead of a 50,000-triangle STL?',
          },
        },
        {
          id: 'p2-s24-code',
          kind: 'code',
          block: 'build',
          title: 'Copy-Ready <inertial> & Fusion STL Visual',
          language: 'xml',
          workspaceMode: 'ros2',
          code: `<link name="base_link">                         <!-- Rigid chassis link -->
  <visual>                                       <!-- Pretty look in RViz/Gazebo -->
    <geometry>                                   <!-- Shape container (mm -> m via scale) -->
      <mesh filename="package://my_bot_description/meshes/base_link.stl"
            scale="0.001 0.001 0.001"/>          <!-- Convert mm CAD to meters -->
    </geometry>
  </visual>
  <collision>                                    <!-- Fast bump shell for physics -->
    <geometry><box size="0.30 0.22 0.08"/></geometry> <!-- Simple box hitbox -->
  </collision>
  <inertial>                                     <!-- Weight + spin resistance -->
    <mass value="2.0"/>                          <!-- 2.0 kg chassis mass -->
    <inertia ixx="0.0077" ixy="0" ixz="0" iyy="0.0161" iyz="0" izz="0.0217"/> <!-- Box tensor -->
  </inertial>
</link>                                          <!-- Close base_link -->`,
          tryThis: 'Keep box size="0.30 0.22 0.08" matching your chassis so wheel collisions match.',
          presenterNotes: {
            say: 'Show students how clean and fast simple box collision + realistic 2.0 kg inertia is.',
            ask: 'If a robot spawns pure white or piled at (0,0,0) in RViz2, what is usually wrong? (Fixed Frame or missing robot_state_publisher!)',
          },
        },
        {
          id: 'p2-s24-terminal',
          kind: 'terminal',
          block: 'build',
          title: 'Inspect & Spin Joints in RViz2',
          note: 'Prepared output. Verify on the lab machine.',
          steps: [
            {
              id: 'p2s24-t1',
              command: 'ros2 launch urdf_tutorial display.launch.py model:=$(pwd)/tiny_bot.urdf',
              output: '[INFO] [robot_state_publisher]: got segment base_link\n(Opens RViz2 + Joint State Publisher GUI sliders)',
              plainMeaning: 'Launches robot_state_publisher + joint_state_publisher_gui + RViz2 using your full path.',
            },
          ],
          presenterNotes: {
            say: 'Remind students to set RViz2 Fixed Frame to base_link and add RobotModel.',
            ask: 'Which node reads /joint_states and publishes the 3D TF positions of moving wheels? (robot_state_publisher)',
          },
        },
        {
          id: 'p2-s24-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'Why should <collision> use a simple box or cylinder while <visual> uses your detailed STL?',
          answer: 'Physics engines run 10x faster and smoother colliding simple boxes than thousands of STL triangles.',
          presenterNotes: {
            say: 'Key simulation performance rule.',
            ask: 'What tag holds mass and inertia matrix? (<inertial>)',
          },
        },
      ],
    },

    // ── SESSION 25 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s25',
      number: 25,
      title: 'XACRO Macros & Package Install Rules',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s25-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 25',
          centerLabel: 'Smart XACRO',
          presenterNotes: {
            say: 'Tired of copy-pasting 40 lines for left_wheel and right_wheel? XACRO adds variables and macros to XML.',
            ask: 'What happens in raw URDF when you change wheel radius on a 4-wheel rover?',
          },
          branches: [
            { id: 'p2s25-1', label: 'xacro:property' },
            { id: 'p2s25-2', label: 'xacro:macro' },
            { id: 'p2s25-3', label: 'Launch Expansion' },
            { id: 'p2s25-4', label: 'Install Folders' },
          ],
        },
        {
          id: 'p2-s25-theory',
          kind: 'theory',
          block: 'theory',
          title: 'XACRO Properties & Macros',
          inPlainWords: 'XACRO is programmable XML: define one wheel macro and stamp left/right copies.',
          thinkOfItLike: 'A robot cookie cutter (<xacro:macro>) plus sticky-note dimensions (<xacro:property>).',
          robotExample: '<xacro:wheel prefix="left" y_reflect="1"/> and y_reflect="-1".',
          watchOut: 'Must include xmlns:xacro="http://www.ros.org/wiki/xacro" in <robot>!',
          diagramId: 'xacro-macros',
          presenterNotes: {
            say: 'Compare XACRO properties directly with Fusion User Parameters from Module 3!',
            ask: 'Does Gazebo read .xacro directly or does launch expand it to URDF text first? (Launch expands it!)',
          },
        },
        {
          id: 'p2-s25-code-xacro',
          kind: 'code',
          block: 'build',
          title: 'Wheel Macro (urdf/wheel.xacro)',
          language: 'xml',
          workspaceMode: 'ros2',
          code: `<xacro:macro name="wheel" params="prefix y_reflect">  <!-- Reusable wheel stamp -->
  <link name="\${prefix}_wheel">                    <!-- Creates left_wheel / right_wheel -->
    <visual><geometry><cylinder radius="\${wheel_r}" length="0.04"/></geometry></visual> <!-- Tire size -->
  </link>
  <joint name="\${prefix}_wheel_joint" type="continuous"> <!-- Free-spinning axle -->
    <parent link="base_link"/>                     <!-- Mounts onto robot body -->
    <child link="\${prefix}_wheel"/>                <!-- Spins this wheel link -->
    <origin xyz="0 \${y_reflect * 0.14} 0" rpy="\${pi/2} 0 0"/> <!-- Left/right offset + stand upright -->
    <axis xyz="0 0 1"/>                            <!-- Spin around wheel axle -->
  </joint>
</xacro:macro>                                     <!-- End macro definition -->`,
          tryThis: 'Change 0.14 to 0.18 to widen both wheels with one macro edit.',
          presenterNotes: {
            say: 'Built-in pi constant in XACRO removes ugly 1.5707963 magic numbers!',
            ask: 'How many times do we call <xacro:wheel .../> to build a 4-wheel robot?',
          },
        },
        {
          id: 'p2-s25-code-launch',
          kind: 'code',
          block: 'build',
          title: 'Expand XACRO in display.launch.py',
          language: 'python',
          workspaceMode: 'ros2',
          code: `from launch.substitutions import Command        # Runs shell command at launch
from launch_ros.parameter_descriptions import ParameterValue # Forces string type

robot_desc = ParameterValue(                      # Prevent YAML parsing XML tags
    Command(['xacro ', xacro_file]),              # Expand .xacro into pure URDF
    value_type=str                                # Keep result as plain text
)
Node(                                             # Start TF tree publisher
    package='robot_state_publisher',              # Built-in URDF TF package
    executable='robot_state_publisher',           # Reads URDF and /joint_states
    parameters=[{'robot_description': robot_desc}]# Pass expanded URDF string
)`,
          tryThis: 'Remember ParameterValue(..., value_type=str) so YAML parser does not choke on XML!',
          presenterNotes: {
            say: 'Also remind students to install urdf/, meshes/, and launch/ inside CMakeLists.txt!',
            ask: 'Why does ParameterValue(..., value_type=str) prevent launch errors in Humble?',
          },
        },
        {
          id: 'p2-s25-terminal',
          kind: 'terminal',
          block: 'build',
          title: 'Test XACRO Expansion in Terminal First',
          note: 'Prepared output. Verify on the lab machine.',
          steps: [
            {
              id: 'p2s25-t1',
              command: 'xacro urdf/my_bot.urdf.xacro > /tmp/my_bot.urdf && check_urdf /tmp/my_bot.urdf',
              output: 'robot name is: my_bot\n---------- Successfully Parsed XML ---------------',
              plainMeaning: 'Expands XACRO into pure URDF and validates every link/joint in 1 second.',
            },
          ],
          presenterNotes: {
            say: 'Always test xacro -> check_urdf before debugging a giant launch stack.',
            ask: 'What common error shows if a folder was omitted from CMakeLists install()? (No such file or directory)',
          },
        },
        {
          id: 'p2-s25-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'Why must launch.py wrap Command(["xacro ", file]) inside ParameterValue(..., value_type=str)?',
          answer: 'Otherwise ROS 2 tries to parse XML brackets as YAML and throws a parameter parse error.',
          presenterNotes: {
            say: 'Classic Humble launch trick.',
            ask: 'What two XACRO tags hold variables and reusable blocks? (xacro:property and xacro:macro)',
          },
        },
      ],
    },

    // ── SESSION 26 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s26',
      number: 26,
      title: 'TF2 Coordinate Frames & REP-105',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s26-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 26',
          centerLabel: 'TF2 Frames',
          presenterNotes: {
            say: 'A LiDAR knows an obstacle is 1.2 m in front of laser_link—TF2 instantly converts that into base_link and map coordinates.',
            ask: 'Why does a robot need separate /tf and /tf_static topics?',
          },
          branches: [
            { id: 'p2s26-1', label: 'REP-105 Chain' },
            { id: 'p2s26-2', label: 'Static vs Dynamic' },
            { id: 'p2s26-3', label: 'Python Broadcaster' },
            { id: 'p2s26-4', label: 'view_frames & echo' },
          ],
        },
        {
          id: 'p2-s26-tree',
          kind: 'urdf',
          block: 'demo',
          title: 'Explore the Robot TF2 Tree',
          viewMode: 'tf-tree',
          frames: [
            { id: 'f1', name: 'map', linkType: 'dynamic', xyz: '0 0 0' },
            { id: 'f2', name: 'odom', parentId: 'f1', linkType: 'dynamic', xyz: '0.12 -0.04 0' },
            { id: 'f3', name: 'base_link', parentId: 'f2', linkType: 'dynamic', xyz: '1.45 0.30 0' },
            { id: 'f4', name: 'laser_link', parentId: 'f3', linkType: 'static', xyz: '0.10 0 0.08' },
            { id: 'f5', name: 'camera_link', parentId: 'f3', linkType: 'static', xyz: '0.18 0 0.12' },
          ],
          caption: 'Click any frame above to see whether it lives on /tf_static (bolted) or /tf (moving).',
          presenterNotes: {
            say: 'Click laser_link vs odom. Static transforms publish once latched; dynamic transforms stream continuously.',
            ask: 'Which standard defines map -> odom -> base_link? (REP-105)',
          },
        },
        {
          id: 'p2-s26-theory',
          kind: 'theory',
          block: 'theory',
          title: 'Static vs Dynamic TF2 & REP-105',
          inPlainWords: 'TF2 tracks where every frame sits over time: map -> odom -> base_link -> sensors.',
          thinkOfItLike: 'A bolted roof rack (/tf_static, publish once) vs spinning wheels & driving car (/tf).',
          robotExample: 'odom -> base_link drifts smoothly; map -> odom jumps gently to fix SLAM drift.',
          watchOut: 'Humble static_transform_publisher uses NAMED flags (--x, --frame-id), not old positional numbers!',
          diagramId: 'tf2-rep105',
          presenterNotes: {
            say: 'Always highlight Humble named flags (--x 0.1 --frame-id base_link --child-frame-id laser_link).',
            ask: 'What happens in Nav2 if base_link has TWO parents? (Broken tree—every child can only have ONE parent!)',
          },
        },
        {
          id: 'p2-s26-terminal',
          kind: 'terminal',
          block: 'build',
          title: 'Publish Static TF & Debug With tf2_tools',
          note: 'Prepared output. Verify on the lab machine.',
          steps: [
            {
              id: 'p2s26-t1',
              command: 'ros2 run tf2_ros static_transform_publisher --x 0.1 --z 0.08 --frame-id base_link --child-frame-id laser_link',
              output: '[INFO] [static_transform_publisher]: Spinning until stopped...',
              plainMeaning: 'Publishes a fixed bolted sensor frame using Humble named flags.',
            },
            {
              id: 'p2s26-t2',
              command: 'ros2 run tf2_tools view_frames\nros2 run tf2_ros tf2_echo base_link laser_link',
              output: 'At time 0.0\n- Translation: [0.100, 0.000, 0.080]',
              plainMeaning: 'Generates a PDF tree diagram and prints the live transform.',
            },
          ],
          presenterNotes: {
            say: 'Whenever frames vanish in RViz2, run view_frames first—it prints the exact orphan subtree!',
            ask: 'What tool draws a PDF of every connected TF frame? (tf2_tools view_frames)',
          },
        },
        {
          id: 'p2-s26-code',
          kind: 'code',
          block: 'build',
          title: 'Dynamic TransformBroadcaster (odom -> base_link)',
          language: 'python',
          workspaceMode: 'ros2',
          code: `from geometry_msgs.msg import TransformStamped    # 3D position + rotation msg
from tf2_ros import TransformBroadcaster          # Tool that sends frames to /tf

class OdomBroadcaster(Node):                        # Node publishing moving base TF
    def __init__(self):                             # Setup runs once on start
        super().__init__('odom_broadcaster')        # Register node name
        self.tf_br = TransformBroadcaster(self)     # Create live /tf broadcaster
        self.x = 0.0                                # Start robot at x = 0 meters
        self.create_timer(0.05, self.publish_tf)    # Send TF at 20 Hz

    def publish_tf(self):                           # Updates odom -> base_link
        t = TransformStamped()                      # Create empty TF message
        t.header.stamp = self.get_clock().now().to_msg() # Stamp with ROS/sim clock
        t.header.frame_id = 'odom'                  # Parent frame name
        t.child_frame_id = 'base_link'              # Child robot chassis frame
        t.transform.translation.x = self.x          # Set robot forward position
        t.transform.rotation.w = 1.0                # 4D quaternion (w=1 means 0 spin)
        self.tf_br.sendTransform(t)                 # Broadcast transform onto /tf`,
          tryThis: 'Increment self.x += 0.01 inside publish_tf() to watch base_link glide in RViz2.',
          presenterNotes: {
            say: 'Point out header.stamp uses self.get_clock().now() so /clock sim time matches automatically, and quaternion (x,y,z,w) needs w=1.0 for zero rotation.',
            ask: 'Why never leave rotation.x=y=z=w=0.0? (Zero quaternion is invalid—w=1.0 is zero rotation!)',
          },
        },
        {
          id: 'p2-s26-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'How many parent frames can base_link have in a valid TF2 tree?',
          answer: 'Exactly one parent (e.g. odom -> base_link)—multiple parents break the tree.',
          presenterNotes: {
            say: 'A tree has one parent per node.',
            ask: 'Which command prints live distance & angle between two frames? (tf2_echo)',
          },
        },
      ],
    },

    // ── SESSION 27 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s27',
      number: 27,
      title: 'Gazebo Fortress & ros_gz_bridge (/clock)',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s27-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 27',
          centerLabel: 'Gazebo Fortress',
          presenterNotes: {
            say: 'Today our robot leaves static RViz2 and enters a real 3D physics world with gravity and collisions.',
            ask: 'If Gazebo runs physics at 0.5x slow motion, whose clock should ROS 2 nodes read?',
          },
          branches: [
            { id: 'p2s27-1', label: 'Fortress vs Classic' },
            { id: 'p2s27-2', label: 'ros_gz_bridge' },
            { id: 'p2s27-3', label: '/clock & use_sim_time' },
            { id: 'p2s27-4', label: 'Spawn Robot' },
          ],
        },
        {
          id: 'p2-s27-tool',
          kind: 'tool',
          block: 'tool',
          title: 'Gazebo Fortress + ros_gz_bridge',
          toolName: 'ros_gz_sim & parameter_bridge',
          distroBadge: 'ROS 2 Humble · Gazebo Fortress',
          whatItIs: 'Modern Gazebo physics simulator paired with ros_gz_bridge to translate topics.',
          whyUsed: 'Simulates gravity, wheels, and sensors safely—replacing legacy Gazebo Classic.',
          diagramId: 'gazebo-bridge-clock',
          presenterNotes: {
            say: 'Flag clearly: Gazebo Classic (gazebo_ros) is EOL on Ubuntu 22.04 Humble—we use Fortress (ros_gz). Also verify gz vs ign commands on your lab install!',
            ask: 'What does ros_gz_bridge do between Gazebo and ROS 2?',
          },
        },
        {
          id: 'p2-s27-theory',
          kind: 'theory',
          block: 'theory',
          title: 'Bridge /clock & Set use_sim_time',
          inPlainWords: 'Gazebo has its own watch (/clock); bridge it to ROS 2 so TF2 timestamps match.',
          thinkOfItLike: 'Two cooks syncing watches before baking so nothing burns.',
          robotExample: 'Every ROS 2 sim node receives use_sim_time: True and subscribes to /clock.',
          watchOut: 'Forgetting /clock or use_sim_time causes "Lookup would require extrapolation into the past" TF errors!',
          diagramId: 'gazebo-bridge-clock',
          presenterNotes: {
            say: 'Explain parameter_bridge bracket direction: [ = Gazebo -> ROS, ] = ROS -> Gazebo, @ = both ways.',
            ask: 'Which direction does /clock travel? (Gazebo -> ROS 2, using [)',
          },
        },
        {
          id: 'p2-s27-terminal',
          kind: 'terminal',
          block: 'build',
          title: 'Start Gazebo, Bridge /clock & Spawn Robot',
          note: 'Verify gz vs ign on your lab install. Prepared output.',
          steps: [
            {
              id: 'p2s27-t1',
              command: 'ros2 launch ros_gz_sim gz_sim.launch.py gz_args:="-r empty.sdf"',
              output: '[INFO] [gz_sim]: Starting Gazebo Fortress (empty.sdf)...',
              plainMeaning: 'Opens Gazebo Fortress already running (-r) in an empty world.',
            },
            {
              id: 'p2s27-t2',
              command: 'ros2 run ros_gz_bridge parameter_bridge /clock@rosgraph_msgs/msg/Clock[gz.msgs.Clock',
              output: '[INFO] [ros_gz_bridge]: Creating GZ->ROS Bridge: [/clock]',
              plainMeaning: 'Bridges Gazebo simulation clock onto ROS 2 /clock.',
            },
            {
              id: 'p2s27-t3',
              command: 'ros2 run ros_gz_sim create -name my_bot -topic robot_description -z 0.1',
              output: '[INFO] [ros_gz_sim]: Entity [my_bot] spawned at z=0.1m.',
              plainMeaning: 'Spawns your URDF robot 10 cm above the floor so wheels never clip!',
            },
          ],
          presenterNotes: {
            say: 'Show why -z 0.1 drops the robot gently onto the ground plane instead of trapping tires underground.',
            ask: 'What happens if you omit -r in gz_args? (Gazebo starts paused!)',
          },
        },
        {
          id: 'p2-s27-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'Why does spawning a robot work, yet TF2 complains about timestamps until you bridge /clock?',
          answer: 'ROS 2 nodes with use_sim_time=True wait for Gazebo’s /clock instead of wall-clock time.',
          presenterNotes: {
            say: 'Bridge /clock is step #1 of every Gazebo launch.',
            ask: 'What symbol in parameter_bridge means Gazebo -> ROS 2? ([)',
          },
        },
      ],
    },

    // ── SESSION 28 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s28',
      number: 28,
      title: 'SDF Worlds & Virtual Sensors (LiDAR, Camera, IMU)',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s28-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 28',
          centerLabel: 'Worlds & Sensors',
          presenterNotes: {
            say: 'Empty worlds are boring—today we build a room with walls and attach virtual LiDAR, Camera, and IMU.',
            ask: 'Why do robots use URDF while Gazebo rooms use SDF?',
          },
          branches: [
            { id: 'p2s28-1', label: 'obstacle_world.sdf' },
            { id: 'p2s28-2', label: 'gpu_lidar Sensor' },
            { id: 'p2s28-3', label: 'Bridge /scan' },
            { id: 'p2s28-4', label: 'gz vs ign Check' },
          ],
        },
        {
          id: 'p2-s28-theory',
          kind: 'theory',
          block: 'theory',
          title: 'SDF Worlds & Gazebo Sensors',
          inPlainWords: 'SDF describes rooms, sunlight, and physics; URDF <gazebo> tags attach virtual sensors.',
          thinkOfItLike: 'Building a stage set with walls (SDF) and clipping eyes onto your actor (URDF).',
          robotExample: 'gpu_lidar publishes Gazebo scans that ros_gz_bridge turns into ROS 2 /scan.',
          watchOut: 'Verify gz vs ign plugin names on your lab Fortress install before launching!',
          diagramId: 'sdf-sensors',
          presenterNotes: {
            say: 'Explicitly flag the Fortress naming detail: Fortress SDF often uses ignition-gazebo-*-system plugins even when launched via gz sim.',
            ask: 'Which topic carries LaserScan messages into RViz2 and Nav2? (/scan)',
          },
        },
        {
          id: 'p2-s28-code-sdf',
          kind: 'code',
          block: 'build',
          title: 'Minimal World (worlds/obstacle_world.sdf)',
          language: 'xml',
          workspaceMode: 'ros2',
          code: `<sdf version="1.8">                                <!-- Gazebo Fortress world format -->
  <world name="obstacle_world">                   <!-- Name of simulated arena -->
    <!-- Verify gz vs ign plugin names on your lab Fortress machine -->
    <!-- Physics engine plugin: simulates gravity and collisions -->
    <plugin filename="ignition-gazebo-physics-system"
            name="ignition::gazebo::systems::Physics"/>
    <!-- Sensor engine plugin: powers LiDAR, camera, and IMU -->
    <plugin filename="ignition-gazebo-sensors-system"
            name="ignition::gazebo::systems::Sensors">
      <render_engine>ogre2</render_engine>                   <!-- Fast 3D GPU renderer -->
    </plugin>                                                <!-- End Sensors plugin -->
    <include><uri>https://fuel.gazebosim.org/1.0/OpenRobotics/models/Ground Plane</uri></include> <!-- Add floor -->
    <include><uri>https://fuel.gazebosim.org/1.0/OpenRobotics/models/Sun</uri></include>          <!-- Add sunlight -->
  </world>                                        <!-- End world block -->
</sdf>                                            <!-- End SDF file -->`,
          tryThis: 'Always load the Sensors system plugin or LiDAR/Camera stay silent in SDF!',
          presenterNotes: {
            say: 'Missing ignition-gazebo-sensors-system inside <world> is the #1 reason virtual LiDARs publish 0 scans.',
            ask: 'Why load both Physics and Sensors plugins in your custom SDF world?',
          },
        },
        {
          id: 'p2-s28-code-sensor',
          kind: 'code',
          block: 'build',
          title: 'Attach Virtual LiDAR Inside XACRO',
          language: 'xml',
          workspaceMode: 'ros2',
          code: `<gazebo reference="laser_link">                   <!-- Attach sensor to URDF link -->
  <sensor name="lidar" type="gpu_lidar">          <!-- Fast GPU ray-casting LiDAR -->
    <topic>scan</topic>                           <!-- Gazebo topic name to publish -->
    <update_rate>10</update_rate>                 <!-- Send 10 scans every second -->
    <gz_frame_id>laser_link</gz_frame_id>         <!-- Match URDF frame (or ignition_frame_id on older Fortress) -->
    <lidar>                                       <!-- LiDAR ray geometry settings -->
      <scan><horizontal><samples>360</samples><min_angle>-3.14</min_angle><max_angle>3.14</max_angle></horizontal></scan> <!-- 360 rays full circle -->
      <range><min>0.12</min><max>10.0</max></range> <!-- Detect objects 12 cm to 10 m -->
    </lidar>                                      <!-- End ray settings -->
  </sensor>                                       <!-- End sensor block -->
</gazebo>                                         <!-- End gazebo URDF tag -->`,
          tryThis: 'Change <update_rate>10</update_rate> to 20 for faster obstacle updates.',
          presenterNotes: {
            say: 'Without <gz_frame_id>laser_link</gz_frame_id>, Gazebo emits un-matched frame IDs like my_bot/base_link/lidar!',
            ask: 'How do you bridge scan into ROS 2? (/scan@sensor_msgs/msg/LaserScan[gz.msgs.LaserScan)',
          },
        },
        {
          id: 'p2-s28-terminal',
          kind: 'terminal',
          block: 'build',
          title: 'Bridge Sensors & Verify Live Data',
          note: 'Prepared output. Verify on the lab machine.',
          steps: [
            {
              id: 'p2s28-t1',
              command: 'ros2 run ros_gz_bridge parameter_bridge /clock@rosgraph_msgs/msg/Clock[gz.msgs.Clock /scan@sensor_msgs/msg/LaserScan[gz.msgs.LaserScan',
              output: '[INFO] [ros_gz_bridge]: Bridging /clock and /scan',
              plainMeaning: 'Bridges both simulation clock and 10 Hz LaserScan rays into ROS 2.',
            },
            {
              id: 'p2s28-t2',
              command: 'ros2 topic hz /scan',
              output: 'average rate: 10.002',
              plainMeaning: 'Proves Gazebo virtual LiDAR data is reaching ROS 2 at 10 Hz.',
            },
          ],
          presenterNotes: {
            say: 'Note on QoS: if RViz2 misses /scan, set LaserScan Display Reliability Policy to Best Effort or System Default!',
            ask: 'What RViz2 Display draws /scan dots in 3D? (LaserScan)',
          },
        },
        {
          id: 'p2-s28-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'Your Gazebo LiDAR runs, yet RViz2 says "frame [my_bot/base_link/lidar] does not exist". What XML tag fixes it?',
          answer: '<gz_frame_id>laser_link</gz_frame_id> inside the <sensor> block.',
          presenterNotes: {
            say: 'Remember that one tag—it saves hours of TF confusion!',
            ask: 'What plugin must your SDF world include for sensors to render? (Sensors system)',
          },
        },
      ],
    },

    // ── SESSION 29 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s29',
      number: 29,
      title: 'ros2_control Hardware Interfaces',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s29-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 29',
          centerLabel: 'ros2_control',
          presenterNotes: {
            say: 'ros2_control lets you write ONE navigation brain that drives Gazebo today and real motors tomorrow.',
            ask: 'How do we swap simulated wheels for real motors without rewriting our controllers?',
          },
          branches: [
            { id: 'p2s29-1', label: 'Cmd vs State' },
            { id: 'p2s29-2', label: '<ros2_control> XML' },
            { id: 'p2s29-3', label: 'Controller Manager' },
            { id: 'p2s29-4', label: 'CLI Inspection' },
          ],
        },
        {
          id: 'p2-s29-theory',
          kind: 'theory',
          block: 'theory',
          title: 'ros2_control Architecture',
          inPlainWords: 'Controllers talk to a Hardware Interface—swap Gazebo for real motors with zero brain changes.',
          thinkOfItLike: 'A car steering wheel & pedals: your driving skill works on both a simulator and a real car.',
          robotExample: 'command_interfaces write wheel velocity; state_interfaces read encoder position.',
          watchOut: 'Joint names MUST match identically across URDF, <ros2_control>, and controllers.yaml!',
          diagramId: 'ros2-control-loop',
          presenterNotes: {
            say: 'Highlight the three layers: Controllers -> Controller Manager -> Hardware Interface.',
            ask: 'What is the difference between a command_interface and a state_interface?',
          },
        },
        {
          id: 'p2-s29-code',
          kind: 'code',
          block: 'build',
          title: 'Wire <ros2_control> + Gazebo Fortress Plugin',
          language: 'xml',
          workspaceMode: 'ros2',
          code: `<ros2_control name="GazeboSystem" type="system">   <!-- Connect URDF joints to control -->
  <hardware>                                      <!-- Choose simulated or real hardware -->
    <plugin>gz_ros2_control/GazeboSimSystem</plugin> <!-- Gazebo Fortress plugin -->
  </hardware>
  <joint name="left_wheel_joint">                 <!-- Must match URDF <joint> name -->
    <command_interface name="velocity"/>          <!-- Controller sends wheel speed -->
    <state_interface name="position"/>            <!-- Hardware reports angle turned -->
    <state_interface name="velocity"/>            <!-- Hardware reports actual speed -->
  </joint>
  <joint name="right_wheel_joint">                <!-- Second wheel joint setup -->
    <command_interface name="velocity"/>          <!-- Right wheel speed command -->
    <state_interface name="position"/>            <!-- Right encoder angle -->
    <state_interface name="velocity"/>            <!-- Right encoder speed -->
  </joint>
</ros2_control>

<gazebo>                                          <!-- Starts controller_manager inside Gazebo -->
  <!-- Or libign_ros2_control-system.so on older Fortress -->
  <plugin filename="libgz_ros2_control-system.so"
          name="gz_ros2_control::GazeboSimROS2ControlPlugin">
    <parameters>$(find my_bot)/config/controllers.yaml</parameters> <!-- Controller settings file -->
  </plugin>
</gazebo>`,
          tryThis: 'Check gz vs ign plugin names on your lab machine if controller_manager does not appear.',
          presenterNotes: {
            say: 'Both blocks are required: <ros2_control> declares joint interfaces, and <gazebo><plugin> boots controller_manager inside Gazebo.',
            ask: 'Which two state interfaces does diff_drive_controller read from wheels? (position and velocity)',
          },
        },
        {
          id: 'p2-s29-terminal',
          kind: 'terminal',
          block: 'build',
          title: 'Verify Hardware Interfaces & Controllers',
          note: 'Prepared output. Verify on the lab machine.',
          steps: [
            {
              id: 'p2s29-t1',
              command: 'ros2 control list_hardware_interfaces',
              output: 'command interfaces:\n  left_wheel_joint/velocity [available] [claimed]\n  right_wheel_joint/velocity [available] [claimed]',
              plainMeaning: 'Confirms Gazebo exported your wheel joints and a controller claimed them.',
            },
            {
              id: 'p2s29-t2',
              command: 'ros2 control list_controllers',
              output: 'joint_state_broadcaster[joint_state_broadcaster/JointStateBroadcaster] active\ndiff_cont[diff_drive_controller/DiffDriveController] active',
              plainMeaning: 'Checks every controller reached the [active] state.',
            },
          ],
          presenterNotes: {
            say: 'If a joint says [unclaimed], your controller YAML joint name has a typo!',
            ask: 'What state must a controller reach before wheels move? (active)',
          },
        },
        {
          id: 'p2-s29-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'Your controller fails to claim left_wheel_joint. What is the first thing to check?',
          answer: 'Check that the joint name string matches identically across URDF <joint>, <ros2_control>, and controllers.yaml.',
          presenterNotes: {
            say: 'Exact string matching saves hours.',
            ask: 'Which command lists claimed and unclaimed hardware interfaces? (ros2 control list_hardware_interfaces)',
          },
        },
      ],
    },

    // ── SESSION 30 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s30',
      number: 30,
      title: 'diff_drive_controller & Arm Trajectories',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s30-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 30',
          centerLabel: 'Controllers',
          presenterNotes: {
            say: 'Today we configure controllers.yaml so /cmd_vel drives wheels smoothly and publishes /odom + TF.',
            ask: 'Who remembers the difference between Twist and TwistStamped in ROS 2 Humble?',
          },
          branches: [
            { id: 'p2s30-1', label: 'controllers.yaml' },
            { id: 'p2s30-2', label: 'use_stamped_vel' },
            { id: 'p2s30-3', label: 'DiffDrive Odom' },
            { id: 'p2s30-4', label: 'Arm Trajectory' },
          ],
        },
        {
          id: 'p2-s30-theory',
          kind: 'theory',
          block: 'theory',
          title: 'diff_drive_controller in Humble',
          inPlainWords: 'diff_drive_controller turns linear.x and angular.z into left/right wheel speeds plus /odom.',
          thinkOfItLike: 'A tank-steer gearbox translating "drive forward & turn" into left and right motor RPMs.',
          robotExample: 'Publishes /odom and odom -> base_link TF automatically for Nav2.',
          watchOut: 'In ROS 2 Humble, set use_stamped_vel: false so teleop_twist_keyboard Twist works!',
          diagramId: 'diff-drive-stamped',
          presenterNotes: {
            say: 'Highlight the Humble trap: teleop sends Twist (unstamped) on /diff_cont/cmd_vel_unstamped when use_stamped_vel: false!',
            ask: 'What two measurements inside YAML must match your CAD robot? (wheel_separation and wheel_radius)',
          },
        },
        {
          id: 'p2-s30-code-yaml',
          kind: 'code',
          block: 'build',
          title: 'Write config/controllers.yaml',
          language: 'yaml',
          workspaceMode: 'ros2',
          code: `controller_manager:                              # Boots and manages all controllers
  ros__parameters:                               # Required ROS 2 header (2 underscores)
    update_rate: 100                             # Control loop runs at 100 Hz
    joint_state_broadcaster:                     # Reads encoders -> /joint_states
      type: joint_state_broadcaster/JointStateBroadcaster
    diff_cont:                                   # Tank-drive wheel controller
      type: diff_drive_controller/DiffDriveController
    arm_controller:                              # Smooth multi-joint arm trajectory controller
      type: joint_trajectory_controller/JointTrajectoryController

diff_cont:                                       # Settings for diff_drive_controller
  ros__parameters:
    left_wheel_names: ["left_wheel_joint"]       # Must match URDF left wheel joint
    right_wheel_names: ["right_wheel_joint"]     # Must match URDF right wheel joint
    wheel_separation: 0.28                       # Distance between left & right wheels (m)
    wheel_radius: 0.045                          # Wheel radius in meters (CAD / 1000)
    use_stamped_vel: false                       # Accept unstamped Twist from teleop

arm_controller:                                  # Position/Velocity/Effort joint controller
  ros__parameters:
    joints: ["arm_joint"]                        # Arm joint to command smoothly
    command_interfaces: ["position"]             # Position (or velocity / effort) interface
    state_interfaces: ["position", "velocity"]   # Read live joint feedback`,
          tryThis: 'Match wheel_separation (0.28 m) and wheel_radius (0.045 m) to your XACRO.',
          stretchTip: 'JointGroupVelocityController and Effort controllers use the same command_interfaces list!',
          presenterNotes: {
            say: 'Warn against wrong wheel_radius—if YAML says 0.045 m when wheel is 0.09 m, /odom distances will be off by 2x! Also mention Position, Velocity, and Effort command interfaces.',
            ask: 'Why do we also load joint_state_broadcaster? (Publishes /joint_states so robot_state_publisher moves wheels in TF/RViz2!)',
          },
        },
        {
          id: 'p2-s30-terminal',
          kind: 'terminal',
          block: 'build',
          title: 'Drive Robot & Send Arm Trajectory Goal',
          note: 'Prepared output. Verify on the lab machine.',
          steps: [
            {
              id: 'p2s30-t1',
              command: 'ros2 run teleop_twist_keyboard teleop_twist_keyboard --ros-args -r /cmd_vel:=/diff_cont/cmd_vel_unstamped',
              output: 'Reading from the keyboard and Publishing to /diff_cont/cmd_vel_unstamped!',
              plainMeaning: 'Remaps keyboard teleop straight into your diff_drive_controller.',
            },
            {
              id: 'p2s30-t2',
              command: 'ros2 topic echo /odom --once',
              output: 'pose:\n  position: {x: 0.84, y: 0.02, z: 0.0}',
              plainMeaning: 'Verifies wheel encoders are updating odometry cleanly.',
            },
            {
              id: 'p2s30-t3',
              command: 'ros2 action send_goal /arm_controller/follow_joint_trajectory control_msgs/action/FollowJointTrajectory "{trajectory: {joint_names: [\'arm_joint\'], points: [{positions: [1.0], time_from_start: {sec: 2}}]}}"',
              output: 'Goal accepted...\nResult: error_code: 0 (SUCCESSFUL)',
              plainMeaning: 'Moves arm_joint smoothly to 1.0 rad in 2 seconds via JointTrajectoryController.',
            },
          ],
          presenterNotes: {
            say: 'Students can test driving with keyboard keys I/J/K/L and send a real FollowJointTrajectory action goal!',
            ask: 'What happens to wheels in RViz2 if joint_state_broadcaster is NOT active?',
          },
        },
        {
          id: 'p2-s30-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'Why did /diff_cont ignore teleop_twist_keyboard until we set use_stamped_vel: false and remapped /cmd_vel_unstamped?',
          answer: 'teleop_twist_keyboard sends Twist (unstamped), whereas Humble defaults or stamped topics expect TwistStamped unless use_stamped_vel is false.',
          presenterNotes: {
            say: 'Memorize that parameter for ROS 2 Humble.',
            ask: 'Which controller publishes /joint_states for RViz2? (joint_state_broadcaster)',
          },
        },
      ],
    },

    // ── SESSION 31 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s31',
      number: 31,
      title: 'Capstone Sim Launch & Physical Lab Safety',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s31-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 31',
          centerLabel: 'Full System',
          presenterNotes: {
            say: 'Final session of Paper 2 Modules 1–4! We wire everything into one launch file and check real-robot safety.',
            ask: 'Why must controller spawners wait until Gazebo finishes spawning the robot?',
          },
          branches: [
            { id: 'p2s31-1', label: 'OnProcessExit Event' },
            { id: 'p2s31-2', label: 'control_lab.launch' },
            { id: 'p2s31-3', label: '4-Step Health Check' },
            { id: 'p2s31-4', label: 'Lab Robot Safety' },
          ],
        },
        {
          id: 'p2-s31-code-launch',
          kind: 'code',
          block: 'build',
          title: 'Capstone Launch (RegisterEventHandler)',
          language: 'python',
          workspaceMode: 'ros2',
          code: `from launch.actions import RegisterEventHandler     # Waits for one action to finish
from launch.event_handlers import OnProcessExit    # Triggers when spawn exits

delay_diff_drive = RegisterEventHandler(            # Delay controllers cleanly
    event_handler=OnProcessExit(                    # Wait until robot exists
        target_action=spawn_entity,                 # Watch Gazebo spawn process
        on_exit=[joint_state_broadcaster_spawner,   # Start encoder TF broadcaster
                 diff_drive_spawner],               # Then start wheel controller
    )                                               # End OnProcessExit rule
)                                                   # End event handler wrapper`,
          tryThis: 'Add arm_controller_spawner to on_exit=[...] so the arm waits for Gazebo spawn too!',
          presenterNotes: {
            say: 'Explain race conditions simply: controllers cannot load onto a robot that has not spawned into Gazebo yet.',
            ask: 'What happens if you launch controller spawners at t=0 without RegisterEventHandler?',
          },
        },
        {
          id: 'p2-s31-terminal-check',
          kind: 'terminal',
          block: 'build',
          title: '4-Step Full-System Health Check',
          note: 'Prepared output. Verify on the lab machine.',
          steps: [
            {
              id: 'p2s31-1',
              command: 'ros2 launch my_bot_description control_lab.launch.py',
              output: '[INFO] [spawner_diff_cont]: Configured and activated diff_cont',
              plainMeaning: '1. Boots Gazebo world, robot, bridge, RViz2, and controllers together.',
            },
            {
              id: 'p2s31-2',
              command: 'ros2 topic hz /clock /scan && ros2 control list_controllers',
              output: '/clock: 100 Hz | /scan: 10 Hz\ndiff_cont [active]  joint_state_broadcaster [active]',
              plainMeaning: '2. Confirms clock, bridged LiDAR, and active motor controllers.',
            },
            {
              id: 'p2s31-3',
              command: 'ros2 run tf2_ros tf2_echo odom base_link',
              output: '- Translation: [0.000, 0.000, 0.000]',
              plainMeaning: '3. Proves live TF2 transform from odometry to robot chassis.',
            },
          ],
          presenterNotes: {
            say: 'Give students this 3-command checklist whenever bringing up any simulated robot.',
            ask: 'Which single node swaps when moving from Gazebo to a real physical rover? (The Hardware Interface plugin!)',
          },
        },
        {
          id: 'p2-s31-lab-robot',
          kind: 'lab',
          block: 'tool',
          isDraft: true,
          title: 'In the Lab: Moving From Sim to Physical Rover',
          labCategory: 'Lab Robot',
          safetyRule: 'Place the robot on blocks with wheels off the floor for every first motor test, and keep one hand on E-stop.',
          checklist: [
            'Switch use_sim_time to false on physical hardware (real wall clock, no Gazebo /clock).',
            'Verify unique ROS_DOMAIN_ID so classmates never command your rover.',
            'Check battery voltage, emergency stop wiring, and wheel spin direction before touching ground.',
          ],
          allowsMediaSlot: true,
          presenterNotes: {
            say: 'Draft safety slide bridging simulation (M4) to physical lab hardware.',
            ask: 'What happens on a real robot if you accidentally leave use_sim_time: true?',
          },
        },
        {
          id: 'p2-s31-ship',
          kind: 'ship',
          block: 'ship',
          title: 'Ship Module 4 Capstone',
          commitMessage: 'feat(m4): complete XACRO + Gazebo Fortress + ros2_control simulation',
          readmeLine: 'Full ROS 2 Humble robot simulation with virtual LiDAR, TF2 tree, and diff_drive_controller.',
          recordingTip: 'Record 15s splitting screen between Gazebo driving around boxes and RViz2 LaserScan.',
          linkedinDraft: 'Completed Modules 1–4 of ROS 2 Humble: designed a robot in Fusion 360, built XACRO/TF2, and drove it in Gazebo Fortress with ros2_control.',
          presenterNotes: {
            say: 'Modules 1 to 4 complete! Students are now ready for SLAM and Nav2 in Module 5+.',
            ask: 'Who wants to see their simulated robot drive through obstacle_world next?',
          },
        },
        {
          id: 'p2-s31-recap',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: true,
          title: 'Master Mind-Map: Recap',
          subtitle: 'Paper 2 Modules 1–4 Complete · Ready for SLAM & Nav2 (M5+)',
          centerLabel: 'Sim & Control',
          presenterNotes: {
            say: 'All branches of Modules 1–4 are complete and verified!',
            ask: 'What single concept across M1–M4 clicked most for you?',
          },
          branches: [
            { id: 'p2m4-r1', label: 'URDF & Inertia', sessionTag: 'S23-24' },
            { id: 'p2m4-r2', label: 'XACRO & RViz2', sessionTag: 'S25' },
            { id: 'p2m4-r3', label: 'TF2 Frames', sessionTag: 'S26' },
            { id: 'p2m4-r4', label: 'Gazebo & Bridge', sessionTag: 'S27' },
            { id: 'p2m4-r5', label: 'Worlds & Sensors', sessionTag: 'S28' },
            { id: 'p2m4-r6', label: 'ros2_control Lab', sessionTag: 'S29-31' },
          ],
        },
      ],
    },
  ],
};
