import { Module } from '../types/course';

export const PAPER2_MODULE_2: Module = {
  id: 'p2-m2',
  code: 'P2-M2',
  title: 'ROS 2 Programming & Communication',
  sessionCountLabel: '9 Sessions · 18 Hours',
  sourceCredit: 'Notes by Levin Jeejan',
  sessions: [
    // ── SESSION 7 ─────────────────────────────────────────────────────────────
    {
      id: 'p2-s7',
      number: 7,
      title: 'Anatomy of a ROS 2 Node (rclpy & rclcpp)',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s7-master',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: 'Master Mind-Map',
          subtitle: 'Module 2 · ROS 2 Programming',
          centerLabel: 'ROS 2 Coding',
          presenterNotes: {
            say: 'Module 2 turns CLI spectators into ROS 2 robot programmers in Python and C++.',
            ask: 'When should a robot use a Topic vs a Service vs an Action?',
          },
          branches: [
            { id: 'p2m2-b1', label: 'Nodes & Spin', sessionTag: 'S7-8' },
            { id: 'p2m2-b2', label: 'Topics (Pub/Sub)', sessionTag: 'S9' },
            { id: 'p2m2-b3', label: 'Services & Actions', sessionTag: 'S10-11' },
            { id: 'p2m2-b4', label: 'Custom Interfaces', sessionTag: 'S12' },
            { id: 'p2m2-b5', label: 'Params & QoS', sessionTag: 'S13-14' },
            { id: 'p2m2-b6', label: 'Lifecycle & Launch', sessionTag: 'S15' },
          ],
        },
        {
          id: 'p2-s7-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 7',
          centerLabel: 'First Node',
          presenterNotes: {
            say: 'Every ROS 2 node follows four lines: init, build node, spin, shutdown.',
            ask: 'Remember OOP classes from Paper 1? Here we inherit from Node!',
          },
          branches: [
            { id: 'p2s7-1', label: 'rclpy vs rclcpp' },
            { id: 'p2s7-2', label: 'OOP Node Class' },
            { id: 'p2s7-3', label: 'setup.py Hook' },
            { id: 'p2s7-4', label: 'Logger Output' },
          ],
        },
        {
          id: 'p2-s7-tool',
          kind: 'tool',
          block: 'tool',
          title: 'rclpy & rclcpp Client Libraries',
          toolName: 'rclpy (Python) & rclcpp (C++)',
          distroBadge: 'ROS 2 Humble',
          whatItIs: 'The official Python and C++ libraries that connect your code to the ROS 2 graph.',
          whyUsed: 'Write fast prototypes in Python or ultra-low-latency motor loops in C++.',
          diagramId: 'rclpy-spin-loop',
          presenterNotes: {
            say: 'Both share the exact same concepts: Node, Publisher, Subscription, Service, Action.',
            ask: 'Why do we avoid Python print() inside nodes and use get_logger().info() instead?',
          },
        },
        {
          id: 'p2-s7-code-py',
          kind: 'code',
          block: 'build',
          title: 'Minimal OOP Python Node',
          language: 'python',
          workspaceMode: 'ros2',
          code: `import rclpy                                      # Load ROS 2 Python tools
from rclpy.node import Node                       # Base blueprint for every node

class BotHeartbeatNode(Node):                       # Our robot heartbeat node
    def __init__(self):                             # Runs once when node boots
        super().__init__('bot_heartbeat')           # Register node name in ROS 2
        self.get_logger().info('Rover-1 awake!')    # Print timestamped status

def main(args=None):                                # Program entry point
    rclpy.init(args=args)                           # Start ROS 2 communication
    node = BotHeartbeatNode()                       # Create our node object
    rclpy.spin(node)                                # Keep listening until Ctrl+C
    node.destroy_node()                             # Free node resources cleanly
    rclpy.shutdown()                                # Close ROS 2 cleanly`,
          tryThis: 'Change "bot_heartbeat" to "rover_pulse" and spot the new name in ros2 node list.',
          stretchTip: 'Try C++ rclcpp::Node with RCLCPP_INFO for sub-millisecond timing.',
          presenterNotes: {
            say: 'Point out super().__init__ sets the node name shown in ros2 node list.',
            ask: 'What line keeps the node alive listening for events? (rclpy.spin(node))',
          },
        },
        {
          id: 'p2-s7-code-cpp',
          kind: 'code',
          block: 'build',
          title: 'Same Node in C++ (rclcpp)',
          language: 'cpp',
          workspaceMode: 'ros2',
          code: `#include "rclcpp/rclcpp.hpp"                         // Load ROS 2 C++ library

class BotHeartbeatCpp : public rclcpp::Node {         // Inherit from ROS 2 Node
public:
  BotHeartbeatCpp() : Node("bot_heartbeat_cpp") {     // Register C++ node name
    RCLCPP_INFO(this->get_logger(), "Rover awake!");  // Log a safe C++ message
  }
};

int main(int argc, char **argv) {                     // C++ program start
  rclcpp::init(argc, argv);                           // Start ROS 2 communication
  rclcpp::spin(std::make_shared<BotHeartbeatCpp>());  // Keep node alive cleanly
  rclcpp::shutdown();                                 // Shut down ROS 2
  return 0;                                           // Tell Ubuntu exit succeeded
}`,
          tryThis: 'Change "bot_heartbeat_cpp" to "arm_cpp" and compare lines with Python.',
          presenterNotes: {
            say: 'Show students they already understand C++ ROS structure because Python uses the exact same flow.',
            ask: 'Which CMake file replaces setup.py in a C++ ament_cmake package?',
          },
        },
        {
          id: 'p2-s7-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'You wrote a Python node, ran colcon build, but ros2 run says "No executable found". What did you miss?',
          answer: 'Adding the executable under console_scripts in setup.py!',
          presenterNotes: {
            say: 'Half of all beginner colcon errors live inside setup.py entry_points.',
            ask: 'Also check the file has def main()!',
          },
        },
      ],
    },

    // ── SESSION 8 ─────────────────────────────────────────────────────────────
    {
      id: 'p2-s8',
      number: 8,
      title: 'Timers, Callbacks & Non-Blocking Spin',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s8-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 8',
          centerLabel: 'Timers & Spin',
          presenterNotes: {
            say: 'Today we stop using while True + time.sleep() inside ROS 2 nodes.',
            ask: 'What happens if a chef falls asleep for 5 seconds while orders keep arriving?',
          },
          branches: [
            { id: 'p2s8-1', label: 'Event Loop Spin' },
            { id: 'p2s8-2', label: 'create_timer()' },
            { id: 'p2s8-3', label: 'No time.sleep()' },
            { id: 'p2s8-4', label: 'Ctrl+C Cleanup' },
          ],
        },
        {
          id: 'p2-s8-theory',
          kind: 'theory',
          block: 'theory',
          title: 'Timers Instead of time.sleep()',
          inPlainWords: 'Use self.create_timer(seconds, callback) so ROS 2 stays free to hear sensors.',
          thinkOfItLike: 'An oven egg-timer: you keep chopping veggies until the bell rings.',
          robotExample: 'A 0.1s timer updates wheel commands while LiDAR callbacks still fire.',
          watchOut: 'Calling time.sleep() inside spin freezes every subscriber on that node!',
          stretchNote: 'Use MutuallyExclusiveCallbackGroup or ReentrantCallbackGroup for heavy work.',
          diagramId: 'rclpy-spin-loop',
          presenterNotes: {
            say: 'This rule prevents 90% of mysterious "my subscriber stopped working" bugs.',
            ask: 'If a timer runs every 0.05s, how many Hz is that? (20 Hz)',
          },
        },
        {
          id: 'p2-s8-code',
          kind: 'code',
          block: 'build',
          title: '2 Hz Heartbeat Timer Node',
          language: 'python',
          workspaceMode: 'ros2',
          code: `import rclpy                                      # Load ROS 2 Python tools
from rclpy.node import Node                       # Base class for ROS 2 nodes

class TimerBot(Node):                               # Node with repeating timer
    def __init__(self):                             # Setup runs once on start
        super().__init__('timer_bot')               # Name this node timer_bot
        self.count = 0                              # Start beat counter at zero
        self.create_timer(0.5, self.on_tick)        # Call on_tick every 0.5 sec

    def on_tick(self):                              # Runs each timer ring
        self.count += 1                             # Count up by one beat
        self.get_logger().info(f'Beat #{self.count}') # Print current beat

def main(args=None):                                # Main entry function
    rclpy.init(args=args)                           # Start ROS 2 middleware
    node = TimerBot()                               # Build the timer node
    try:                                            # Run until user stops it
        rclpy.spin(node)                            # Keep event loop spinning
    except KeyboardInterrupt:                       # Catch Ctrl+C cleanly
        pass                                        # Skip error stack trace
    node.destroy_node()                             # Clean up node memory
    rclpy.shutdown()                                # Shut down ROS 2`,
          tryThis: 'Change 0.5 to 0.1 for a 10 Hz heartbeat in your workspace.',
          presenterNotes: {
            say: 'Notice try/except KeyboardInterrupt keeps Ctrl+C exit clean without ugly tracebacks.',
            ask: 'Why do we pass self.on_tick WITHOUT parentheses?',
          },
        },
        {
          id: 'p2-s8-challenge',
          kind: 'challenge',
          block: 'challenge',
          title: 'Pair Challenge: Battery Countdown Timer',
          task: 'Write a 1 Hz timer callback that drops battery_pct by 5% each tick and logs LOW BATTERY below 20%.',
          pairGoal: 'Starter code gives the node skeleton; fill in on_tick().',
          hint: 'Use self.get_logger().warn(...) when self.battery < 20.',
          starterLanguage: 'python',
          workspaceMode: 'ros2',
          starterCode: `class BatteryWatch(Node):
    def __init__(self):
        super().__init__('battery_watch')
        self.battery = 100
        self.create_timer(1.0, self.on_tick)

    def on_tick(self):
        # reduce self.battery and warn below 20
        pass`,
          modelSolution: `def on_tick(self):
    self.battery = max(0, self.battery - 5)
    if self.battery < 20:
        self.get_logger().warn(f'LOW BATTERY: {self.battery}%')
    else:
        self.get_logger().info(f'Battery: {self.battery}%')`,
          presenterNotes: {
            say: 'Give pairs 10 minutes. Remind them max(0, ...) stops battery going negative.',
            ask: 'Which logger level shows yellow warning text? (.warn)',
          },
        },
        {
          id: 'p2-s8-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'Why should you NEVER put time.sleep(5) inside a ROS 2 callback?',
          answer: 'It blocks rclpy.spin(), stalling all other timers and subscribers on that node.',
          presenterNotes: {
            say: 'Quick check before leaving Session 8.',
            ask: 'What should you use instead? (create_timer)',
          },
        },
      ],
    },

    // ── SESSION 9 ─────────────────────────────────────────────────────────────
    {
      id: 'p2-s9',
      number: 9,
      title: 'Topics: Publishers & Subscribers',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s9-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 9',
          centerLabel: 'Pub / Sub',
          presenterNotes: {
            say: 'Topics are the bloodstream of ROS 2—continuous streams like LiDAR, camera, and velocity.',
            ask: 'Does a radio DJ stop playing if nobody turns on a radio?',
          },
          branches: [
            { id: 'p2s9-1', label: 'Radio Analogy' },
            { id: 'p2s9-2', label: 'Publisher Node' },
            { id: 'p2s9-3', label: 'Subscriber Node' },
            { id: 'p2s9-4', label: 'Drive Turtlesim' },
          ],
        },
        {
          id: 'p2-s9-flow',
          kind: 'msgflow',
          block: 'demo',
          title: 'How Topics Stream Data',
          mode: 'pubsub',
          senderLabel: '/lidar_node (Pub)',
          channelLabel: '/scan (LaserScan)',
          receiverLabel: '/safety_stop (Sub)',
          steps: [
            { id: 'f1', title: 'Advertise', detail: 'Publisher opens topic /scan with message type LaserScan.', status: 'active' },
            { id: 'f2', title: 'Subscribe', detail: 'Any number of nodes tune in to /scan anytime.', status: 'active' },
            { id: 'f3', title: 'Stream', detail: 'Messages flow continuously one-way with no reply needed.', status: 'ok' },
          ],
          presenterNotes: {
            say: 'Step through Publish -> Subscribe -> Stream. Emphasize many-to-many decoupling.',
            ask: 'Can two different nodes subscribe to /scan at the exact same time? (Yes!)',
          },
        },
        {
          id: 'p2-s9-theory',
          kind: 'theory',
          block: 'theory',
          title: 'Topics (Publish / Subscribe)',
          inPlainWords: 'A named one-way stream where publishers broadcast and subscribers listen.',
          thinkOfItLike: 'A radio station: the DJ broadcasts; zero or 100 cars can tune in.',
          robotExample: '/camera/image_raw streams frames; /cmd_vel streams wheel velocity.',
          watchOut: 'Publisher and subscriber MUST use the exact same topic name AND message type!',
          diagramId: 'pubsub-topic',
          presenterNotes: {
            say: 'Spelling /cmd_vel vs /cmdvel silently creates two separate topics that never meet.',
            ask: 'How do you check active topic names and types? (ros2 topic list -t)',
          },
        },
        {
          id: 'p2-s9-code',
          kind: 'code',
          block: 'build',
          title: 'Python Velocity Publisher (Turtlesim)',
          language: 'python',
          workspaceMode: 'ros2',
          code: `import rclpy                                      # Load ROS 2 Python tools
from rclpy.node import Node                       # Base blueprint for our node
from geometry_msgs.msg import Twist                 # Standard speed message

class CircleDriver(Node):                           # Node that steers in circles
    def __init__(self):                             # Setup runs once at boot
        super().__init__('circle_driver')           # Set node name in graph
        self.pub = self.create_publisher(           # Open topic broadcaster
            Twist, '/turtle1/cmd_vel', 10)          # Type, topic, queue size
        self.create_timer(0.1, self.drive)          # Send drive cmd 10x per sec

    def drive(self):                                # Timer callback every 0.1s
        msg = Twist()                               # Create empty speed packet
        msg.linear.x = 1.5                          # Forward speed (m/s)
        msg.angular.z = 1.0                         # Turn rate (rad/s)
        self.pub.publish(msg)                       # Broadcast onto topic`,
          tryThis: 'Change msg.angular.z from 1.0 to 2.0 to tighten the turtle circle.',
          stretchTip: 'Add a Subscriber to /turtle1/pose and stop when x > 8.0!',
          presenterNotes: {
            say: 'Point out queue_size 10 and the Twist() message object creation.',
            ask: 'What package provides Twist? (geometry_msgs — remember to add it to package.xml!)',
          },
        },
        {
          id: 'p2-s9-challenge',
          kind: 'challenge',
          block: 'challenge',
          title: 'Pair Challenge: Wall-Stop Subscriber',
          task: 'Add a subscription to /turtle1/pose. If msg.x > 9.0, publish zero Twist instead of driving.',
          pairGoal: 'Combine create_subscription(Pose, ...) with create_publisher(Twist, ...).',
          hint: 'from turtlesim.msg import Pose — save self.pose_x inside your callback.',
          modelSolution: `self.pose_x = 5.5
self.create_subscription(Pose, '/turtle1/pose', self.on_pose, 10)

def on_pose(self, msg):
    self.pose_x = msg.x

def drive(self):
    cmd = Twist()
    cmd.linear.x = 0.0 if self.pose_x > 9.0 else 1.5
    self.pub.publish(cmd)`,
          presenterNotes: {
            say: 'This is a real closed-loop controller in 15 lines of Python!',
            ask: 'Why do we store self.pose_x instead of publishing straight inside every single print?',
          },
        },
        {
          id: 'p2-s9-ship',
          kind: 'ship',
          block: 'ship',
          title: 'Ship Topic Loop',
          commitMessage: 'feat(m2): add closed-loop turtlesim wall-stop node',
          readmeLine: 'Publishes Twist commands to /turtle1/cmd_vel and stops via /turtle1/pose.',
          recordingTip: 'Record 10s of the turtle driving smoothly and braking before the right wall.',
          linkedinDraft: 'Built a closed-loop ROS 2 Pub/Sub controller in Python for turtlesim.',
          presenterNotes: {
            say: 'Nice milestone—students just built their first sensor-to-actuator ROS 2 loop.',
            ask: 'What real sensor replaces /turtle1/pose on a physical rover?',
          },
        },
      ],
    },

    // ── SESSION 10 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s10',
      number: 10,
      title: 'Services: Ask & Answer Fast',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s10-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 10',
          centerLabel: 'Services',
          presenterNotes: {
            say: 'Topics stream nonstop. Services are one-shot phone calls: ask once, get one reply.',
            ask: 'Why is a Service better than a Topic for resetting a map or taking a snapshot?',
          },
          branches: [
            { id: 'p2s10-1', label: 'Request / Response' },
            { id: 'p2s10-2', label: 'Service Server' },
            { id: 'p2s10-3', label: 'call_async()' },
            { id: 'p2s10-4', label: 'CLI Service Call' },
          ],
        },
        {
          id: 'p2-s10-flow',
          kind: 'msgflow',
          block: 'demo',
          title: 'Service Request & Response',
          mode: 'service',
          senderLabel: '/mission_client',
          channelLabel: '/add_two_ints',
          receiverLabel: '/math_server',
          steps: [
            { id: 's1', title: 'Request', detail: 'Client sends a=3, b=5 once to /add_two_ints.', status: 'active' },
            { id: 's2', title: 'Compute', detail: 'Server runs callback quickly and fills response.sum = 8.', status: 'active' },
            { id: 's3', title: 'Response', detail: 'Server returns sum=8; connection finishes immediately.', status: 'ok' },
          ],
          presenterNotes: {
            say: 'Step through Request -> Compute -> Response.',
            ask: 'What happens if two servers advertise the same service name?',
          },
        },
        {
          id: 'p2-s10-theory',
          kind: 'theory',
          block: 'theory',
          title: 'Services (Client / Server)',
          inPlainWords: 'A one-time question-and-answer call between a Client and a Server.',
          thinkOfItLike: 'Asking a store clerk "Is this in stock?" and waiting for "Yes" or "No".',
          robotExample: '/spawn a new turtle, /clear the screen, or trigger a gripper clamp.',
          watchOut: 'Never use blocking client.call() inside a callback—use call_async()!',
          diagramId: 'service-client',
          presenterNotes: {
            say: 'Using synchronous call() inside spin causes a classic ROS 2 deadlock!',
            ask: 'When is a Service the WRONG tool? (Long 30-second driving tasks—use Actions!)',
          },
        },
        {
          id: 'p2-s10-code',
          kind: 'code',
          block: 'build',
          title: 'Python Service Server',
          language: 'python',
          workspaceMode: 'ros2',
          code: `from example_interfaces.srv import AddTwoInts   # Built-in a + b service type

class MathServer(Node):                             # Node answering add requests
    def __init__(self):                             # Runs once when node starts
        super().__init__('math_server')             # Register node name
        self.create_service(                        # Open service counter
            AddTwoInts, 'add_two_ints', self.on_add)# Type, name, handler fn

    def on_add(self, request, response):            # Runs once per client ask
        response.sum = request.a + request.b        # Compute sum into response
        self.get_logger().info(f'Sum={response.sum}')# Log reply for debugging
        return response                             # Send answer back to client`,
          tryThis: 'Change + to * in response.sum to turn MathServer into MultiplyServer.',
          presenterNotes: {
            say: 'Remember to ALWAYS return response at the end of a service server callback.',
            ask: 'What breaks if you forget return response?',
          },
        },
        {
          id: 'p2-s10-code-client',
          kind: 'code',
          block: 'build',
          title: 'Python Async Service Client (call_async)',
          language: 'python',
          workspaceMode: 'ros2',
          code: `class MathClient(Node):                             # Node that asks MathServer
    def __init__(self):                             # Setup runs once on start
        super().__init__('math_client')             # Name this client node
        self.cli = self.create_client(              # Build service phone link
            AddTwoInts, 'add_two_ints')             # Must match server name/type

    def send_ask(self, a, b):                       # Ask without freezing spin
        req = AddTwoInts.Request()                  # Build empty request envelope
        req.a, req.b = a, b                         # Fill in two numbers to add
        future = self.cli.call_async(req)           # Send ask and get a ticket
        future.add_done_callback(self.on_reply)     # Run on_reply when answered

    def on_reply(self, future):                     # Runs when server replies
        self.get_logger().info(f'Got {future.result().sum}') # Read answer safely`,
          tryThis: 'Change a, b in send_ask(4, 9) and notice spin() never freezes while waiting.',
          presenterNotes: {
            say: 'Using call_async() + add_done_callback() keeps sensors running smoothly while waiting for a server.',
            ask: 'What object does call_async() hand back right away? (A Future ticket)',
          },
        },
        {
          id: 'p2-s10-terminal',
          kind: 'terminal',
          block: 'build',
          title: 'Test Service From Terminal',
          note: 'Prepared output. Verify on the lab machine.',
          steps: [
            {
              id: 'p2s10-t1',
              command: 'ros2 service list -t',
              output: '/add_two_ints [example_interfaces/srv/AddTwoInts]',
              plainMeaning: 'Shows active services and their request/response types.',
            },
            {
              id: 'p2s10-t2',
              command: 'ros2 service call /add_two_ints example_interfaces/srv/AddTwoInts "{a: 4, b: 9}"',
              output: 'response:\nexample_interfaces.srv.AddTwoInts_Response(sum=13)',
              plainMeaning: 'Calls your running server and prints the reply.',
            },
          ],
          presenterNotes: {
            say: 'Testing your server from CLI before writing a client saves half the debugging time.',
            ask: 'What happens if the server is not running when you call?',
          },
        },
        {
          id: 'p2-s10-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'Why must a ROS 2 node call a service with call_async() instead of call() inside a callback?',
          answer: 'Blocking call() inside a callback freezes spin() and deadlocks the node.',
          presenterNotes: {
            say: 'Lock this habit in early.',
            ask: 'What returns from call_async()? (A Future object)',
          },
        },
      ],
    },

    // ── SESSION 11 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s11',
      number: 11,
      title: 'Actions: Long Tasks With Feedback & Cancel',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s11-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 11',
          centerLabel: 'ROS 2 Actions',
          presenterNotes: {
            say: 'Driving 20 meters down a hallway takes time. Actions let the robot report progress and cancel mid-way.',
            ask: 'How is ordering food delivery different from asking a quick yes/no question?',
          },
          branches: [
            { id: 'p2s11-1', label: 'Goal + Feedback' },
            { id: 'p2s11-2', label: 'Cancel Mid-Run' },
            { id: 'p2s11-3', label: 'Action Server' },
            { id: 'p2s11-4', label: 'CLI send_goal' },
          ],
        },
        {
          id: 'p2-s11-flow',
          kind: 'msgflow',
          block: 'demo',
          title: 'Action Lifecycle: Goal -> Feedback -> Result',
          mode: 'action',
          senderLabel: '/nav_client',
          channelLabel: '/drive_to_goal',
          receiverLabel: '/motion_server',
          steps: [
            { id: 'a1', title: '1. Send Goal', detail: 'Client asks server: "Drive 5 meters forward."', status: 'active' },
            { id: 'a2', title: '2. Stream Feedback', detail: 'Server sends live progress: 20%, 40%, 60%...', status: 'active' },
            { id: 'a3', title: '3. Result (or Cancel)', detail: 'Server finishes at 100%—or stops cleanly if Client cancels.', status: 'ok' },
          ],
          presenterNotes: {
            say: 'Step through Goal -> Feedback -> Result. Highlight cancel safety!',
            ask: 'Which famous ROS 2 package uses Actions for every navigation trip? (Nav2)',
          },
        },
        {
          id: 'p2-s11-theory',
          kind: 'theory',
          block: 'theory',
          title: 'Topic vs Service vs Action',
          inPlainWords: 'Actions combine a Goal, live Feedback updates, and a Final Result—plus Cancel.',
          thinkOfItLike: 'Food delivery: place order (Goal), watch rider on map (Feedback), get bag (Result).',
          robotExample: 'NavigateToPose in Nav2 or MoveGroup in MoveIt 2 arm planning.',
          watchOut: 'Use ReentrantCallbackGroup or separate thread so cancel requests work while executing!',
          diagramId: 'action-feedback',
          presenterNotes: {
            say: 'Keep the three rules clear: Topic = stream, Service = quick ask, Action = long job.',
            ask: 'Which of the three supports cancelling a half-finished move?',
          },
        },
        {
          id: 'p2-s11-code',
          kind: 'code',
          block: 'build',
          title: 'Robot Rotate Action Server (rclpy.action)',
          language: 'python',
          workspaceMode: 'ros2',
          code: `from rclpy.action import ActionServer             # Load ROS 2 Action tools
from turtlesim.action import RotateAbsolute         # Built-in turtle turn action

class TurnServer(Node):                             # Node executing timed turns
    def __init__(self):                             # Setup runs once on boot
        super().__init__('turn_server')             # Register node name
        self._srv = ActionServer(                   # Open long-task Action server
            self, RotateAbsolute, 'turn_bot', self.execute) # Action type + handler

    def execute(self, goal_handle):                 # Runs when a goal arrives
        fb = RotateAbsolute.Feedback()              # Empty progress update msg
        for left in [2.0, 1.0, 0.0]:                # Simulate 3 turn steps left
            if goal_handle.is_cancel_requested:     # Check if user pressed Cancel
                goal_handle.canceled()              # Confirm clean abort
                return RotateAbsolute.Result()      # Exit without finishing
            fb.remaining = left                     # Fill radians left to turn
            goal_handle.publish_feedback(fb)        # Stream live progress %
        goal_handle.succeed()                       # Mark task 100% done
        res = RotateAbsolute.Result()               # Build final report packet
        res.delta = goal_handle.request.theta       # Report total angle turned
        return res                                  # Send Result back to client`,
          tryThis: 'Change the feedback steps [2.0, 1.0, 0.0] to match a slower 5-step turn.',
          presenterNotes: {
            say: 'Point out goal_handle.is_cancel_requested inside the loop—good robot code always checks for cancel.',
            ask: 'What happens if you forget goal_handle.succeed() before returning Result?',
          },
        },
        {
          id: 'p2-s11-terminal',
          kind: 'terminal',
          block: 'build',
          title: 'Rotate Turtlesim & Watch Action Feedback',
          note: 'Prepared output. Verify on the lab machine.',
          steps: [
            {
              id: 'p2s11-t1',
              command: 'ros2 action send_goal /turtle1/rotate_absolute turtlesim/action/RotateAbsolute "{theta: 3.14}" --feedback',
              output: 'Goal accepted...\nFeedback: remaining: 2.08\nFeedback: remaining: 0.94\nResult: delta: -3.12',
              plainMeaning: 'Turns the turtle to 180° while streaming remaining angle feedback.',
            },
          ],
          presenterNotes: {
            say: 'Never forget --feedback at the end of ros2 action send_goal when watching progress!',
            ask: 'Which built-in node provides /turtle1/rotate_absolute right out of the box? (turtlesim_node)',
          },
        },
        {
          id: 'p2-s11-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'You want a robot arm to pick up a cup over 6 seconds, report % complete, and allow E-stop cancel. Topic, Service, or Action?',
          answer: 'Action—because it takes time, sends live feedback, and supports cancel.',
          presenterNotes: {
            say: 'Clean rule of thumb for all robotics interviews.',
            ask: 'What about streaming IMU gyro data at 200 Hz? (Topic!)',
          },
        },
      ],
    },

    // ── SESSION 12 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s12',
      number: 12,
      title: 'Custom .msg, .srv & .action Interfaces',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s12-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 12',
          centerLabel: 'Custom Messages',
          presenterNotes: {
            say: 'Built-in messages cover Twist and String, but your robot also needs battery + mode + temp together.',
            ask: 'What file divider separates Request from Response in a .srv file?',
          },
          branches: [
            { id: 'p2s12-1', label: 'Separate CMake Pkg' },
            { id: 'p2s12-2', label: '.msg / .srv / .action' },
            { id: 'p2s12-3', label: 'rosidl Generator' },
            { id: 'p2s12-4', label: 'interface show' },
          ],
        },
        {
          id: 'p2-s12-theory',
          kind: 'theory',
          block: 'theory',
          title: 'Dedicated Interface Package',
          inPlainWords: 'Put custom .msg/.srv/.action files in their own ament_cmake package.',
          thinkOfItLike: 'A shared dictionary both Python and C++ teams read from.',
          robotExample: 'my_bot_interfaces holds BotStatus.msg and SetPatrolMode.srv.',
          watchOut: 'Even Python nodes need an ament_cmake package to compile rosidl messages!',
          diagramId: 'custom-interface-build',
          presenterNotes: {
            say: 'Important ROS 2 quirk: ament_python packages CANNOT generate .msg files alone.',
            ask: 'What happens if you name a message file lowercase like bot_status.msg? (Build fails—must be PascalCase!)',
          },
        },
        {
          id: 'p2-s12-code-def',
          kind: 'code',
          block: 'build',
          title: 'Write BotStatus.msg & SetMode.srv',
          language: 'yaml',
          workspaceMode: 'ros2',
          code: `# msg/BotStatus.msg                  # Custom topic message (PascalCase!)
string bot_name                      # Text label like "rover_1"
float32 battery_pct                  # Decimal battery percentage 0..100
bool is_charging                     # True when docked on charger

# srv/SetMode.srv                    # Custom request / response service
string mode                          # Input mode name ("patrol" or "idle")
---                                  # Three dashes split Request / Response
bool accepted                        # True if robot switched cleanly
string detail                        # Short status message back`,
          tryThis: 'Add a float32 voltage_v field below battery_pct in BotStatus.msg.',
          presenterNotes: {
            say: 'An .action file uses TWO --- dividers: Goal --- Result --- Feedback.',
            ask: 'Which divider separates Goal, Result, and Feedback in .action? (Three dashes ---)',
          },
        },
        {
          id: 'p2-s12-code-cmake',
          kind: 'code',
          block: 'build',
          title: 'Register in CMakeLists.txt',
          language: 'cmake',
          workspaceMode: 'ros2',
          code: `find_package(rosidl_default_generators REQUIRED) # Load ROS 2 message compiler

rosidl_generate_interfaces(\${PROJECT_NAME}      # Build Python & C++ classes
  "msg/BotStatus.msg"                            # Generate BotStatus topic type
  "srv/SetMode.srv"                              # Generate SetMode service type
)                                                # Close interface generator list`,
          tryThis: 'Also add <member_of_group>rosidl_interface_packages</member_of_group> in package.xml.',
          presenterNotes: {
            say: 'Missing that one XML tag in package.xml is the #1 rosidl build failure.',
            ask: 'How do we verify the new message after colcon build? (ros2 interface show)',
          },
        },
        {
          id: 'p2-s12-challenge',
          kind: 'challenge',
          block: 'challenge',
          title: 'Pair Challenge: Inspect Custom Interface',
          task: 'Build my_bot_interfaces, source install/setup.bash, and print BotStatus fields from CLI.',
          pairGoal: 'Verify both Python and C++ can see my_bot_interfaces/msg/BotStatus.',
          hint: 'ros2 interface show my_bot_interfaces/msg/BotStatus',
          modelSolution: 'cd ~/ros2_ws\ncolcon build --packages-select my_bot_interfaces\nsource install/setup.bash\nros2 interface show my_bot_interfaces/msg/BotStatus',
          presenterNotes: {
            say: 'Notice --packages-select saves time by building just one package.',
            ask: 'Should every message file live in msg/ and every service in srv/? (Yes!)',
          },
        },
        {
          id: 'p2-s12-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'Why do we create custom .msg files inside an ament_cmake package even for Python robots?',
          answer: 'Because rosidl_default_generators only builds interfaces via ament_cmake, generating both Python and C++ classes.',
          presenterNotes: {
            say: 'Short, memorable rule.',
            ask: 'What naming rule must every .msg filename follow? (PascalCase)',
          },
        },
      ],
    },

    // ── SESSION 13 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s13',
      number: 13,
      title: 'Parameters & YAML Config Files',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s13-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 13',
          centerLabel: 'Params & YAML',
          presenterNotes: {
            say: 'Hard-coding speed = 1.4 inside Python means rebuilding just to tune a rover. Parameters solve that.',
            ask: 'Have you ever changed PID gains on a robot without editing code?',
          },
          branches: [
            { id: 'p2s13-1', label: 'declare_parameter' },
            { id: 'p2s13-2', label: 'YAML Config' },
            { id: 'p2s13-3', label: 'Live ros2 param' },
            { id: 'p2s13-4', label: 'Safety Guard' },
          ],
        },
        {
          id: 'p2-s13-theory',
          kind: 'theory',
          block: 'theory',
          title: 'Parameters & YAML Files',
          inPlainWords: 'Parameters are live settings on a node that you change without editing code.',
          thinkOfItLike: 'Dashboard knobs on a car—tweak cruise speed without rebuilding the engine.',
          robotExample: 'max_speed, wheel_radius, and kp_gain loaded cleanly from bot_params.yaml.',
          watchOut: 'YAML top key MUST match node name, then ros__parameters (with TWO underscores!).',
          diagramId: 'param-yaml',
          presenterNotes: {
            say: 'Warn about double underscore in ros__parameters AND exact 2-space YAML indentation.',
            ask: 'What happens if you try to read a parameter before declare_parameter()?',
          },
        },
        {
          id: 'p2-s13-code-py',
          kind: 'code',
          block: 'build',
          title: 'Declare + Validate Speed Safely',
          language: 'python',
          workspaceMode: 'ros2',
          code: `from rcl_interfaces.msg import SetParametersResult # Reply type for param checks

class TunedBot(Node):                               # Node with safe live settings
    def __init__(self):                             # Setup runs once at start
        super().__init__('tuned_bot')               # Register node name tuned_bot
        self.declare_parameter('max_speed', 1.4)    # Create speed knob (default 1.4)
        self.add_on_set_parameters_callback(        # Guard every live knob edit
            self.check_params)                      # Run check_params on change

    def check_params(self, params):                 # Validates new parameter values
        for p in params:                            # Check each edited setting
            if p.name == 'max_speed' and p.value <= 0.0: # Block zero or negative speed
                return SetParametersResult(successful=False, reason='Must be > 0') # Reject unsafe edit
        return SetParametersResult(successful=True) # Accept safe parameter edit`,
          tryThis: 'Add an upper speed cap (p.value > 5.0) to protect indoor lab rovers.',
          stretchTip: 'In C++ store the handle returned by add_on_set_parameters_callback as a class member!',
          presenterNotes: {
            say: 'Dynamic callbacks protect hardware from typos like max_speed: -50.0.',
            ask: 'What happens in C++ if you forget to save OnSetParametersCallbackHandle?',
          },
        },
        {
          id: 'p2-s13-code-yaml',
          kind: 'code',
          block: 'build',
          title: 'Save Settings in config/bot_params.yaml',
          language: 'yaml',
          workspaceMode: 'ros2',
          code: `tuned_bot:               # Must match exact node name
  ros__parameters:       # Required ROS 2 header (TWO underscores!)
    max_speed: 2.2       # Overrides default speed to 2.2 m/s
    safety_dist: 0.45    # Stop distance in meters before walls`,
          tryThis: 'Change max_speed to 1.8 and note the 2-space YAML indent.',
          presenterNotes: {
            say: 'Explain why YAML beats typing 10 --ros-args -p flags on the command line.',
            ask: 'Where does ros2 run load this file from? (--ros-args --params-file)',
          },
        },
        {
          id: 'p2-s13-terminal',
          kind: 'terminal',
          block: 'build',
          title: 'Load YAML & Tune Live in Terminal',
          note: 'Prepared output. Verify on the lab machine.',
          steps: [
            {
              id: 'p2s13-1',
              command: 'ros2 run my_robot_pkg tuned_bot --ros-args --params-file config/bot_params.yaml',
              output: '[INFO] [tuned_bot]: max_speed = 2.2',
              plainMeaning: 'Boots the node using your YAML config file.',
            },
            {
              id: 'p2s13-2',
              command: 'ros2 param set /tuned_bot max_speed -1.0',
              output: 'Set parameter failed: Must be > 0',
              plainMeaning: 'Your validation callback safely blocks dangerous negative speed!',
            },
          ],
          presenterNotes: {
            say: 'Students love seeing Set parameter failed: Must be > 0 block bad inputs live.',
            ask: 'Which command dumps all live parameters into a new YAML? (ros2 param dump)',
          },
        },
        {
          id: 'p2-s13-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'Your YAML file is ignored when launching /my_bot. What two YAML typos cause this 90% of the time?',
          answer: '1) Top key does not match the node name, or 2) single underscore in ros_parameters instead of ros__parameters.',
          presenterNotes: {
            say: 'Keep a mental checklist for YAML files.',
            ask: 'How many underscores in ros__parameters? (Two!)',
          },
        },
      ],
    },

    // ── SESSION 14 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s14',
      number: 14,
      title: 'Quality of Service (QoS): Why Topics Go Silent',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s14-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 14',
          centerLabel: 'QoS Rules',
          presenterNotes: {
            say: 'Ever subscribe to a camera or LiDAR and get ZERO messages with NO error? That is QoS mismatch.',
            ask: 'Should a live video call stop to resend a dropped frame from 2 seconds ago?',
          },
          branches: [
            { id: 'p2s14-1', label: 'Reliable vs Best Effort' },
            { id: 'p2s14-2', label: 'Durability Latching' },
            { id: 'p2s14-3', label: 'QoS Mismatch' },
            { id: 'p2s14-4', label: 'topic info -v' },
          ],
        },
        {
          id: 'p2-s14-flow',
          kind: 'msgflow',
          block: 'demo',
          title: 'Live Simulation: QoS Mismatch!',
          mode: 'qos-mismatch',
          senderLabel: '/lidar_sensor (BEST_EFFORT)',
          channelLabel: '/scan',
          receiverLabel: '/planner (RELIABLE)',
          steps: [
            { id: 'q1', title: 'Offer vs Request', detail: 'Sensor offers BEST_EFFORT. Planner demands RELIABLE.', status: 'active' },
            { id: 'q2', title: 'Compatibility Check', detail: 'DDS compares QoS: Offered (Best Effort) < Requested (Reliable).', status: 'dropped' },
            { id: 'q3', title: 'Silent Drop!', detail: 'No crash, no error—messages NEVER reach /planner until QoS matches!', status: 'dropped' },
          ],
          presenterNotes: {
            say: 'Click Next Step to watch Step 2 & 3 drop packets! Rule: Offered >= Requested.',
            ask: 'How do we fix /planner so it hears the BEST_EFFORT sensor?',
          },
        },
        {
          id: 'p2-s14-theory',
          kind: 'theory',
          block: 'theory',
          title: 'QoS Policies Made Simple',
          inPlainWords: 'QoS sets delivery rules: RELIABLE resends lost data; BEST_EFFORT sends latest only.',
          thinkOfItLike: 'Signed parcel (Reliable) vs live TV broadcast (Best Effort).',
          robotExample: 'Use qos_profile_sensor_data for LiDAR/camera; Transient Local for static maps.',
          watchOut: 'A RELIABLE subscriber CANNOT hear a BEST_EFFORT publisher!',
          diagramId: 'qos-policies',
          presenterNotes: {
            say: 'Notice the reverse works: a BEST_EFFORT subscriber CAN hear a RELIABLE publisher.',
            ask: 'Which Durability setting saves the static /map for late-joining nodes? (Transient Local)',
          },
        },
        {
          id: 'p2-s14-code',
          kind: 'code',
          block: 'build',
          title: 'Set Explicit QoS Profile & Sensor Preset',
          language: 'python',
          workspaceMode: 'ros2',
          code: `from rclpy.qos import (QoSProfile, ReliabilityPolicy, # Import QoS building blocks
                       DurabilityPolicy, HistoryPolicy, qos_profile_sensor_data)
from sensor_msgs.msg import LaserScan               # LiDAR scan message type

map_qos = QoSProfile(                               # Custom latched map QoS rule
    reliability=ReliabilityPolicy.RELIABLE,         # Guarantee every packet arrives
    durability=DurabilityPolicy.TRANSIENT_LOCAL,    # Save last map for late nodes
    history=HistoryPolicy.KEEP_LAST, depth=10)      # Keep newest 10 messages only

self.scan_sub = self.create_subscription(           # Listen to fast 10 Hz LiDAR
    LaserScan, '/scan', self.on_scan,               # Topic + callback function
    qos_profile_sensor_data)                        # Preset: Best Effort + KeepLast`,
          tryThis: 'Swap qos_profile_sensor_data for map_qos when subscribing to a static /map.',
          presenterNotes: {
            say: 'Show both: explicit QoSProfile (Reliability, Durability, History) for maps, and qos_profile_sensor_data for fast sensors.',
            ask: 'Which Durability policy lets a late-joining node still receive /map? (TRANSIENT_LOCAL)',
          },
        },
        {
          id: 'p2-s14-terminal',
          kind: 'terminal',
          block: 'build',
          title: 'Catch Silent QoS Mismatch in 2 Seconds',
          note: 'Prepared output. Verify on the lab machine.',
          steps: [
            {
              id: 'p2s14-t1',
              command: 'ros2 topic info -v /scan',
              output: 'Publisher:  Reliability: BEST_EFFORT\nSubscriber: Reliability: RELIABLE  <-- MISMATCH!',
              plainMeaning: '-v prints exact QoS profiles for every publisher and subscriber.',
            },
          ],
          presenterNotes: {
            say: 'Remember -v (verbose) on ros2 topic info. It reveals mismatched QoS immediately.',
            ask: 'Who prints Reliability in plain English? (ros2 topic info -v)',
          },
        },
        {
          id: 'p2-s14-exit',
          kind: 'exit',
          block: 'exit',
          title: 'Exit Ticket',
          question: 'A LiDAR publishes BEST_EFFORT and your node subscribes RELIABLE. What happens?',
          answer: 'They are incompatible—your subscriber receives zero messages silently.',
          presenterNotes: {
            say: 'This single fact solves one of the trickiest ROS 2 bugs.',
            ask: 'Which flag inspects QoS profiles in the terminal? (ros2 topic info -v)',
          },
        },
      ],
    },

    // ── SESSION 15 ────────────────────────────────────────────────────────────
    {
      id: 'p2-s15',
      number: 15,
      title: 'Lifecycle Nodes, Launch Files & Fleet Lab',
      durationHours: 2,
      slides: [
        {
          id: 'p2-s15-map',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: false,
          title: "Today's Map",
          subtitle: 'Session 15',
          centerLabel: 'Safe Launch',
          presenterNotes: {
            say: 'Final session of Module 2! We make nodes start safely in stages and launch whole fleets at once.',
            ask: 'Should a motor driver spin wheels before cameras and safety stops finish loading?',
          },
          branches: [
            { id: 'p2s15-1', label: 'Lifecycle States' },
            { id: 'p2s15-2', label: 'on_configure / activate' },
            { id: 'p2s15-3', label: 'Python Launch' },
            { id: 'p2s15-4', label: 'Namespaces' },
          ],
        },
        {
          id: 'p2-s15-theory-life',
          kind: 'theory',
          block: 'theory',
          title: 'Managed Lifecycle Nodes',
          inPlainWords: 'Lifecycle nodes separate "load config" from "arm motors" using safe state steps.',
          thinkOfItLike: 'Car ignition: Key ON (configure dashboard) before Drive (activate engine).',
          robotExample: 'Nav2 map_server and planner wait cleanly in Inactive until Ready.',
          watchOut: 'In C++ lifecycle nodes, pass node->get_node_base_interface() into rclcpp::spin!',
          diagramId: 'lifecycle-states',
          presenterNotes: {
            say: 'Four steady states: Unconfigured -> Inactive -> Active -> Finalized.',
            ask: 'What happens to a lifecycle publisher while the node is Inactive? (It stays quiet!)',
          },
        },
        {
          id: 'p2-s15-terminal-life',
          kind: 'terminal',
          block: 'build',
          title: 'Flip Ignition With ros2 lifecycle',
          note: 'Prepared output. Verify on the lab machine.',
          steps: [
            {
              id: 'p2s15-l1',
              command: 'ros2 lifecycle set /motor_driver configure',
              output: 'Transitioning successful  (State: inactive)',
              plainMeaning: 'Runs on_configure(): reads YAML and checks ports, motors still off.',
            },
            {
              id: 'p2s15-l2',
              command: 'ros2 lifecycle set /motor_driver activate',
              output: 'Transitioning successful  (State: active)',
              plainMeaning: 'Runs on_activate(): enables live publishing and motor control.',
            },
          ],
          presenterNotes: {
            say: 'Show how cleanly we pause motors without killing the node: ros2 lifecycle set deactivate.',
            ask: 'Which state loads parameters without moving motors? (Inactive via configure)',
          },
        },
        {
          id: 'p2-s15-code-life',
          kind: 'code',
          block: 'build',
          title: 'Python Lifecycle Node (on_configure & on_activate)',
          language: 'python',
          workspaceMode: 'ros2',
          code: `from rclpy.lifecycle import LifecycleNode, TransitionCallbackReturn # Lifecycle tools

class MotorLifecycle(LifecycleNode):                    # Staged startup motor node
    def __init__(self):                                 # Starts in Unconfigured state
        super().__init__('motor_driver')                # Register node name

    def on_configure(self, state):                      # Key ON: load config safely
        self.pub = self.create_lifecycle_publisher(...) # Publisher stays muted for now
        return TransitionCallbackReturn.SUCCESS         # Move to Inactive state

    def on_activate(self, state):                       # Drive ON: arm motors now
        self.get_logger().info('Motors armed!')         # Safe to publish commands
        return super().on_activate(state)               # Unmute publisher -> Active`,
          tryThis: 'Add an on_deactivate() method to pause motors safely without shutting down.',
          presenterNotes: {
            say: 'In Python, create_lifecycle_publisher stays silent automatically until on_activate runs.',
            ask: 'Which callback runs first when you call ros2 lifecycle set configure? (on_configure)',
          },
        },
        {
          id: 'p2-s15-theory-launch',
          kind: 'theory',
          block: 'theory',
          title: 'Launch Files & Namespaces',
          inPlainWords: 'One .launch.py file starts 10 nodes, loads YAML configs, and isolates robots.',
          thinkOfItLike: 'An orchestra conductor raising a baton so every instrument starts together.',
          robotExample: 'Launch /bot1 and /bot2 with namespace= so /bot1/cmd_vel never hits /bot2.',
          watchOut: 'Never forget to install launch/ and config/ in setup.py data_files or CMakeLists!',
          diagramId: 'launch-file-tree',
          presenterNotes: {
            say: 'Relative topic names ("cmd_vel" without leading /) automatically inherit namespace!',
            ask: 'What breaks if you write "/cmd_vel" with a leading slash inside a namespaced node?',
          },
        },
        {
          id: 'p2-s15-code-launch',
          kind: 'code',
          block: 'build',
          title: 'Multi-Robot Launch File (launch/fleet.launch.py)',
          language: 'python',
          workspaceMode: 'ros2',
          code: `from launch import LaunchDescription                # Top container for launch actions
from launch_ros.actions import Node                 # Action that starts one ROS 2 node

def generate_launch_description():                  # Required entry function name
    return LaunchDescription([                      # List every node to boot together
        Node(                                       # Start Robot 1 simulator
            package='turtlesim',                    # Package holding executable
            executable='turtlesim_node',            # Program name to run
            namespace='bot1',                       # Isolates topics under /bot1/...
            name='sim'                              # Node name -> /bot1/sim
        ),
        Node(                                       # Start Robot 2 simulator
            package='turtlesim',                    # Same package, second copy
            executable='turtlesim_node',            # Same program executable
            namespace='bot2',                       # Isolates topics under /bot2/...
            name='sim',                             # Node name -> /bot2/sim
            remappings=[('/bot2/turtle1/cmd_vel', '/fleet_cmd')] # Rename topic
        ),
    ])`,
          tryThis: 'Add a third Node with namespace="bot3" to launch a 3-robot fleet.',
          presenterNotes: {
            say: 'Point out generate_launch_description() is the exact function name ROS 2 looks for.',
            ask: 'Why did both nodes stay distinct even though both have name="sim"? (Different namespaces!)',
          },
        },
        {
          id: 'p2-s15-ship',
          kind: 'ship',
          block: 'ship',
          title: 'Ship Module 2',
          commitMessage: 'feat(m2): add pub/sub, services, actions, QoS, lifecycle, and fleet launch',
          readmeLine: 'Complete ROS 2 communication package with YAML tuning and multi-robot launch.',
          recordingTip: 'Record 15s of fleet.launch.py running /bot1/sim and /bot2/sim side by side.',
          linkedinDraft: 'Completed Module 2 of ROS 2 Humble: rclpy/rclcpp nodes, custom interfaces, QoS, lifecycle states, and launch files.',
          presenterNotes: {
            say: 'Big milestone! Students now know full ROS 2 middleware programming.',
            ask: 'Next module we switch gears into Fusion 360 to design our robot chassis!',
          },
        },
        {
          id: 'p2-s15-recap',
          kind: 'mindmap',
          block: 'mindmap',
          isRecap: true,
          title: 'Master Mind-Map: Recap',
          subtitle: 'Module 2 Complete · Ready for Module 3 (Fusion 360)',
          centerLabel: 'ROS 2 Coding',
          presenterNotes: {
            say: 'All six pillars of ROS 2 programming are ticked green!',
            ask: 'Which communication pattern fits your favorite robot project?',
          },
          branches: [
            { id: 'p2m2-r1', label: 'Nodes & Spin', sessionTag: 'S7-8' },
            { id: 'p2m2-r2', label: 'Topics (Pub/Sub)', sessionTag: 'S9' },
            { id: 'p2m2-r3', label: 'Services & Actions', sessionTag: 'S10-11' },
            { id: 'p2m2-r4', label: 'Custom Interfaces', sessionTag: 'S12' },
            { id: 'p2m2-r5', label: 'Params & QoS', sessionTag: 'S13-14' },
            { id: 'p2m2-r6', label: 'Lifecycle & Launch', sessionTag: 'S15' },
          ],
        },
      ],
    },
  ],
};
