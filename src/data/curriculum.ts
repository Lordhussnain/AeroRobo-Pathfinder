export interface SubTopic {
  id: string;
  title: string;
  description: string;
  details: string;
  formula?: string;
  conceptKey?: string;
  subModules?: string[];
  prerequisites?: string[];
  textbook?: string;
  notes?: string;
  learningObjectives?: string[];
}

export interface Section {
  title: string;
  topics: SubTopic[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  objective: string;
  materials: string[];
  milestone: string;
  steps: string[];
  codeTemplate: {
    filename: string;
    language: string;
    code: string;
  };
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Resource {
  title: string;
  platform: string;
  url: string;
  cost: string;
  description: string;
  type: 'video' | 'book' | 'interactive' | 'doc';
}

export interface Phase {
  id: string;
  num: number;
  title: string;
  subtitle: string;
  timeCommitment: string;
  shortDescription: string;
  badge: string;
  color: string;
  accentColor: string;
  sections: Section[];
  project: Project;
  quizzes: QuizQuestion[];
  resources: Resource[];
}

export interface Tool {
  id: string;
  name: string;
  category: 'software' | 'hardware' | 'middleware' | 'framework';
  description: string;
  url: string;
  logoColor: string;
}

export const TOOLS: Tool[] = [
  { id: 'ros2', name: 'ROS 2', category: 'middleware', description: 'Robot Operating System 2 - industry-standard modular middleware for building robot nodes, topics, and actions.', url: 'https://docs.ros.org/', logoColor: 'bg-rose-500' },
  { id: 'gazebo', name: 'Gazebo', category: 'software', description: 'A highly advanced 3D robotics physics-based simulator. Integrated with ROS 2 and PX4 SITL.', url: 'https://gazebosim.org/', logoColor: 'bg-orange-500' },
  { id: 'pytorch', name: 'PyTorch', category: 'framework', description: 'An open-source machine learning framework widely used for computer vision, reinforcement learning, and deep learning on the edge.', url: 'https://pytorch.org/', logoColor: 'bg-red-500' },
  { id: 'arduino', name: 'Arduino', category: 'hardware', description: 'An easy-to-use prototyping platform with basic 8-bit/32-bit microcontrollers, great for introductory electronics.', url: 'https://www.arduino.cc/', logoColor: 'bg-teal-500' },
  { id: 'stm32', name: 'STM32', category: 'hardware', description: '32-bit ARM Cortex-M microcontrollers providing high-speed processing, hardware timers, and advanced communication buses.', url: 'https://www.st.com/', logoColor: 'bg-blue-600' },
  { id: 'px4', name: 'PX4 Autopilot', category: 'software', description: 'An open-source flight control software stack for drones, helicopters, and rovers, featuring state estimation and safety gates.', url: 'https://px4.io/', logoColor: 'bg-indigo-600' },
  { id: 'matlab', name: 'MATLAB/Python', category: 'software', description: 'Numerical computing environment used for control system design, simulation, and matrix operations. Python (NumPy/SciPy) is a great free alternative.', url: 'https://www.mathworks.com/', logoColor: 'bg-cyan-500' }
];

export const CURRICULUM: Phase[] = [
  {
    id: 'phase-1',
    num: 1,
    title: 'Scientific & Mathematical Bedrock',
    subtitle: 'From First Principles',
    timeCommitment: '6-9 Months (accelerated)',
    shortDescription: 'Master the load-bearing math and physics that power aerospace and robotics systems, ending with a derived robot arm simulation.',
    badge: 'Ground Cadet',
    color: 'text-indigo-600 border-indigo-200 bg-indigo-50',
    accentColor: 'indigo',
    sections: [
      {
        title: 'Mathematics',
        topics: [
          {
            id: 'p1_calc',
            title: 'Calculus I–III (limits, derivatives, integrals, multivariable, vector calc)',
            description: 'Limits, derivatives, integrals, and vector calculus.',
            details: 'Calculus allows you to model continuous physical systems. Multivariable calculus introduces partial derivatives, gradients, and the Jacobian matrix, which is the cornerstone for mapping coordinate transformations.',
            formula: 'J = \\begin{bmatrix} \\frac{\\partial x}{\\partial \\theta_1} & \\frac{\\partial x}{\\partial \\theta_2} \\\\ \\frac{\\partial y}{\\partial \\theta_1} & \\frac{\\partial y}{\\partial \\theta_2} \\end{bmatrix}',
            conceptKey: 'Jacobian',
            textbook: 'Calculus — Stewart, or Thomas\' Calculus',
            notes: 'Supplement with 3Blue1Brown\'s \'Essence of Calculus\' for geometric intuition before the algebra',
            learningObjectives: ['Understand the geometric intuition of rates of change','Compute integrals for continuous systems','Apply vector calculus for physical fields'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p1_linalg',
            title: 'Linear Algebra',
            description: 'The highest-leverage math course in this roadmap.',
            details: 'Every rotation, transform, and state-space model downstream depends on this. Covers matrices, vector spaces, eigenvalues, eigenvectors, and spatial transformations.',
            formula: 'A \\mathbf{v} = \\lambda \\mathbf{v}',
            conceptKey: 'Transformation',
            textbook: 'Introduction to Linear Algebra — Gilbert Strang (+ MIT OCW 18.06)',
            notes: 'The single highest-leverage math course in this entire roadmap — every rotation, transform, and state-space model downstream depends on this',
            learningObjectives: ['Master matrix operations and transformations','Understand state-space models and vector spaces','Apply SVD for data reduction and coordinate transformations'],
            subModules: ['Vectors & Matrices','Systems of Equations','Eigenvalues & Eigenvectors','SVD'],
            prerequisites: ['High School Algebra']
          },
          {
            id: 'p1_ode',
            title: 'Ordinary & Partial Differential Equations',
            description: 'Modeling continuous physical systems and heat transfer.',
            details: 'Physical systems are described by ODEs. PDEs matter later for heat transfer (thermal control) and aerodynamics.',
            formula: '\\dot{\\mathbf{x}}(t) = A\\mathbf{x}(t) + B\\mathbf{u}(t)',
            conceptKey: 'State-Space',
            textbook: 'Elementary Differential Equations — Boyce & DiPrima',
            notes: 'PDEs matter later for heat transfer (thermal control) and aerodynamics',
            learningObjectives: ['Model dynamic systems with differential equations','Solve linear ODEs using Laplace transforms','Formulate foundational PDE models'],
            subModules: ['First-Order ODEs','Second-Order Linear ODEs','Laplace Transforms','Introduction to PDEs'],
            prerequisites: ['p1_calc','p1_linalg']
          },
          {
            id: 'p1_stochastic',
            title: 'Probability, Statistics & Stochastic Processes',
            description: 'Probability models feeding into estimation theory.',
            details: 'Directly feeds Kalman filtering and estimation theory in Phase 2-3. Covers probability density functions, random variables, and Gaussian white noise models.',
            conceptKey: 'Stochastic',
            textbook: 'Probability and Statistics — DeGroot & Schervish / Introduction to Probability Models — Sheldon Ross',
            notes: 'Directly feeds Kalman filtering and estimation theory in Phase 2–3',
            learningObjectives: ['Quantify uncertainty in system measurements','Model random processes statistically','Build the foundation for Kalman filters'],
            subModules: ['Probability Spaces','Random Variables','Distributions','Stochastic Processes'],
            prerequisites: ['p1_calc']
          },
          {
            id: 'p1_numerical',
            title: 'Numerical Methods',
            description: 'The bridge from closed-form math to code.',
            details: 'Learn how to numerically solve equations and simulate systems using code, transferring mathematical models into Python/MATLAB execution.',
            conceptKey: 'Simulation',
            textbook: 'Numerical Methods for Engineers — Chapra & Canale',
            notes: 'The bridge from closed-form math to code you\'ll actually run',
            learningObjectives: ['Translate continuous math into discrete code','Solve non-linear equations programmatically','Analyze stability of numerical integration'],
            subModules: ['Root Finding','Numerical Integration','Solving ODEs Numerically','Error Analysis'],
            prerequisites: ['p1_calc','p1_linalg']
          },
          {
            id: 'p1_discrete',
            title: 'Discrete Mathematics & Graph Theory',
            description: 'The foundation of algorithms and network structures.',
            details: 'Master logic, set theory, combinatorics, and graph theory. Crucial for path planning algorithms (like A* or Dijkstra), state machines, and understanding discrete-time control systems.',
            conceptKey: 'Graphs',
            subModules: ['Logic & Proofs','Set Theory','Combinatorics','Graph Theory'],
            prerequisites: ['High School Math']
          },
          {
            id: 'p1_optimization',
            title: 'Optimization & Convexity',
            description: 'Finding the mathematically "best" solution.',
            details: 'Study convex optimization, gradient descent, and linear programming. This is the mathematical engine behind training neural networks, trajectory generation, and Model Predictive Control (MPC).',
            conceptKey: 'Optimization',
            subModules: ['Linear Programming','Convex Optimization','Gradient Descent','Lagrange Multipliers'],
            prerequisites: ['p1_calc','p1_linalg']
          }
        ]
      },
      {
        title: 'Physics & Chemistry',
        topics: [
          {
            id: 'p1_mechanics',
            title: 'Classical Mechanics (intro → Lagrangian/Hamiltonian)',
            description: 'Newtonian to Lagrangian/Hamiltonian formalism.',
            details: 'The conceptual foundation for robot dynamics and orbital mechanics. Move beyond simple forces to Lagrangian mechanics to model complex multi-body systems.',
            formula: 'L = T - V \\quad \\text{and} \\quad \\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}_i}\\right) - \\frac{\\partial L}{\\partial q_i} = 0',
            conceptKey: 'Lagrangian',
            textbook: 'Halliday/Resnick/Walker → Classical Mechanics by John Taylor',
            notes: 'Taylor\'s treatment of Lagrangian mechanics is the conceptual foundation for robot dynamics and orbital mechanics later. Don\'t skip it even though it feels \'theoretical.\'',
            learningObjectives: ['Derive equations of motion using Lagrangian formalism','Understand conservation laws','Model complex multi-body systems'],
            subModules: ['Kinematics','Newtonian Dynamics','Work & Energy','Lagrangian Mechanics'],
            prerequisites: ['p1_calc','p1_ode']
          },
          {
            id: 'p1_thermo',
            title: 'Thermodynamics & General Chemistry',
            description: 'Needed for propulsion, batteries, and thermal design.',
            details: 'Master the laws of thermodynamics, closed/open gas cycles, and battery electrochemistry.',
            conceptKey: 'Propulsion',
            textbook: 'Thermodynamics: An Engineering Approach — Cengel & Boles / OpenStax Chemistry',
            notes: 'Needed for propulsion, batteries, spacecraft thermal design. General chemistry is enough for battery electrochemistry and basic propellant chemistry.',
            learningObjectives: ['Analyze thermal energy transfer','Understand fundamental battery chemistry','Apply thermodynamic cycles to propulsion'],
            subModules: ['Laws of Thermodynamics','Heat Transfer','Ideal Gas Law','Electrochemistry Basics'],
            prerequisites: ['p1_calc']
          },
          {
            id: 'p1_em',
            title: 'Electromagnetism',
            description: 'Motors, sensors, antennas, and semiconductor physics.',
            details: 'Fundamental for power systems and actuators. Understand electric charge, potential, inductance, magnetic fields, and Faraday\'s law.',
            conceptKey: 'Electromagnetism',
            textbook: 'Introduction to Electrodynamics — Griffiths',
            notes: 'Needed for motors, sensors, antennas, semiconductor physics',
            learningObjectives: ['Understand the foundation of electric motors','Analyze electromagnetic wave propagation','Master Maxwells equations'],
            subModules: ['Electrostatics','Magnetism','Maxwells Equations','Electromagnetic Waves'],
            prerequisites: ['p1_calc','p1_ode']
          },
          {
            id: 'p1_materials_base',
            title: 'Materials Science (composites + semiconductors)',
            description: 'Composites for airframes and semiconductors for chips.',
            details: 'Aerospace structures require high strength-to-weight ratios (carbon fiber composites). Also covers the fundamentals of semiconductor physics.',
            conceptKey: 'Material Science',
            textbook: 'Materials Science and Engineering: An Introduction — Callister',
            notes: 'Composites = airframes; semiconductors = every chip you\'ll touch in Phase 2–3',
            learningObjectives: ['Select appropriate materials for aerospace structures','Understand semiconductor principles for electronics','Evaluate material strength-to-weight ratios'],
            subModules: ['Atomic Structure','Crystal Lattices','Material Properties','Semiconductors'],
            prerequisites: ['High School Chemistry']
          },
          {
            id: 'p1_modern_physics',
            title: 'Modern & Quantum Physics',
            description: 'Wave-particle duality, atomic structure, and relativity.',
            details: 'Understand the fundamental limits of sensors and the physical principles underlying lasers (LiDAR), atomic clocks (GPS synchronization), and emerging quantum sensors.',
            conceptKey: 'Quantum',
            subModules: ['Special Relativity','Quantum Mechanics Basics','Atomic Physics','Nuclear Physics'],
            prerequisites: ['p1_mechanics','p1_em']
          }
        ]
      },
      {
        title: 'Engineering Essentials',
        topics: [
          {
            id: 'p1_circuits',
            title: 'Circuit Theory',
            description: 'Resistors, capacitors, inductors, op-amps, and signal conditioning.',
            details: 'Analyze electrical circuits containing passive and active components, loop/nodal analysis, and frequency filters.',
            conceptKey: 'Circuits',
            textbook: 'The Art of Electronics — Horowitz & Hill + Sedra & Smith Microelectronic Circuits',
            notes: 'Horowitz & Hill is the book working engineers actually keep on their desk',
            learningObjectives: ['Analyze and design analog circuits','Filter signals using passive and active components','Interface sensors with microcontrollers'],
            subModules: ['Ohms & Kirchhoffs Laws','RC/RL/RLC Circuits','Op-Amps','AC Analysis'],
            prerequisites: ['p1_em','p1_ode']
          },
          {
            id: 'p1_statics',
            title: 'Statics & Dynamics',
            description: 'Engineering mechanics for structural and dynamic analysis.',
            details: 'Understand how forces affect rigid bodies at rest (statics) and in motion (dynamics).',
            conceptKey: 'Dynamics',
            textbook: 'Hibbeler, Engineering Mechanics: Statics and ...Dynamics',
            notes: 'Essential for structural analysis and rigid body motion',
            learningObjectives: ['Analyze forces in static structures','Calculate moments of inertia','Determine dynamic loads on moving parts'],
            subModules: ['Force Vectors','Equilibrium','Trusses','Friction & Moment of Inertia'],
            prerequisites: ['p1_mechanics']
          },
          {
            id: 'p1_fluids',
            title: 'Fluid Mechanics',
            description: 'General fluid properties before aerodynamics.',
            details: 'Study fluid statics and dynamics, conservation of mass/momentum, and boundary layers.',
            conceptKey: 'Aerodynamics',
            textbook: 'Fundamentals of Fluid Mechanics — Munson, Young, Okiishi',
            notes: 'General treatment here; aerodynamics-specific fluid mechanics comes in Phase 4',
            learningObjectives: ['Analyze pressure distributions in fluids','Apply Bernoullis equation to flow problems','Understand viscous effects and boundary layers'],
            subModules: ['Fluid Statics','Bernoullis Equation','Navier-Stokes Basics','Boundary Layers'],
            prerequisites: ['p1_mechanics','p1_ode']
          },
          {
            id: 'p1_systems_eng',
            title: 'Systems Engineering',
            description: 'Requirements, V-model, Trade Studies, and ICDs.',
            details: 'Individual component mastery means little without integration. Learn requirements engineering, the V-model, Interface Control Documents (ICDs), and Model-Based Systems Engineering (MBSE).',
            conceptKey: 'Systems Eng',
            subModules: ['Requirements Analysis','V-Model','Trade Studies','MBSE'],
            prerequisites: []
          },
          {
            id: 'p1_cpp_py',
            title: 'Programming for Engineers',
            description: 'C++ memory management and Python numeric computing.',
            details: 'Master C++ smart pointers, embedded limitations, and Python\'s SciPy/NumPy stack for control simulation algorithms.',
            conceptKey: 'Software',
            subModules: ['C++ Memory Management','Object-Oriented Programming','Python NumPy/SciPy','Data Structures'],
            prerequisites: []
          },
          {
            id: 'p1_data_structures',
            title: 'Data Structures & Algorithms',
            description: 'Efficient data management for real-time systems.',
            details: 'Learn arrays, linked lists, trees, hash maps, and algorithmic time complexity (Big O notation). Essential for writing highly performant code where memory and CPU cycles are constrained.',
            conceptKey: 'Algorithms',
            subModules: ['Arrays & Linked Lists','Stacks & Queues','Trees & Graphs','Algorithm Complexity'],
            prerequisites: ['p1_cpp_py']
          }
        ]
      }
    ],
    project: {
      id: 'proj-1',
      title: 'The Pendulum-to-Robot Bridge',
      description: 'Derive the equations of motion for a 2-DOF robot arm (or double pendulum) by hand using Lagrangian mechanics. Numerically simulate the resulting nonlinear ODEs in Python. Then build a small physical 2-servo version on an Arduino and compare real behavior against your simulation, including where friction and backlash make them diverge. This single project touches calculus, differential equations, classical mechanics, numerical methods, and your first taste of embedded control — genuinely a "bedrock" capstone, not a toy.',
      objective: 'Derive the equations of motion for a 2-DOF robot arm (or double pendulum) by hand using Lagrangian mechanics. Numerically simulate the resulting nonlinear ODEs in Python. Build a small physical 2-servo version on an Arduino and compare real behavior against simulation.',
      materials: [
        'Python with NumPy/SciPy',
        'Arduino Uno or Nano',
        '2x Standard RC Servos',
        '3D printed or laser-cut arm links',
        'Breadboard and jumper wires'
      ],
      milestone: 'Successfully derive the Lagrangian equations, simulate the arm moving to a setpoint in Python, and mirror that motion on the physical hardware.',
      steps: [
        'Calculate Kinetic (T) and Potential (V) energy for a 2-link system to form the Lagrangian.',
        'Derive the nonlinear differential equations of motion using the Euler-Lagrange equations.',
        'Write a Python script using scipy.integrate.odeint to simulate the arm swinging.',
        'Wire two servos to an Arduino and write a sketch to control their angles.',
        'Compare the simulated ideal motion against the physical motion with friction and backlash.'
      ],
      codeTemplate: {
        filename: 'robot_arm_sim.py',
        language: 'python',
        code: `import numpy as np
from scipy.integrate import odeint
import matplotlib.pyplot as plt

# Physical constants
m1, m2 = 1.0, 1.0  # masses (kg)
l1, l2 = 1.0, 1.0  # lengths (m)
g = 9.81           # gravity (m/s^2)

def double_pendulum_derivatives(state, t):
    theta1, z1, theta2, z2 = state
    
    # Precompute common terms
    c, s = np.cos(theta1 - theta2), np.sin(theta1 - theta2)
    
    # Mass matrix and force vector from Lagrangian derivation
    M11 = (m1 + m2) * l1**2
    M12 = m2 * l1 * l2 * c
    M21 = m2 * l1 * l2 * c
    M22 = m2 * l2**2
    
    F1 = -m2 * l1 * l2 * s * z2**2 - (m1 + m2) * g * l1 * np.sin(theta1)
    F2 = m2 * l1 * l2 * s * z1**2 - m2 * g * l2 * np.sin(theta2)
    
    # Solve linear system M * [theta1_ddot, theta2_ddot]^T = [F1, F2]^T
    M = np.array([[M11, M12], [M21, M22]])
    F = np.array([F1, F2])
    accel = np.linalg.solve(M, F)
    
    return [z1, accel[0], z2, accel[1]]

# Initial state [theta1, omega1, theta2, omega2]
state0 = [np.pi/2, 0.0, np.pi/2, 0.0]
time = np.linspace(0, 10, 500)

# Integrate ODE
solution = odeint(double_pendulum_derivatives, state0, time)

print("Simulation complete. Ready to plot or send trajectories to Arduino via Serial.")`
      }
    },
    quizzes: [
      {
        id: 'q1_1',
        question: 'Which mathematical framework provides the highest leverage for deriving complex robotic multi-body dynamics without mapping every internal reaction force?',
        options: ['Newtonian Mechanics', 'Lagrangian Mechanics', 'Quantum Mechanics', 'Statistical Mechanics'],
        correctIndex: 1,
        explanation: 'Lagrangian mechanics uses scalar energy values (Kinetic and Potential) instead of vector forces, making it vastly easier to derive equations of motion for complex, constrained robotic systems.'
      },
      {
        id: 'q1_2',
        question: 'What is the primary role of the Jacobian matrix in robotics?',
        options: ['Solving differential equations', 'Mapping joint velocities to end-effector velocities in Cartesian space', 'Filtering out sensor noise', 'Managing memory allocation in C++'],
        correctIndex: 1,
        explanation: 'The Jacobian matrix contains partial derivatives that map the rate of change in joint angles (joint space) directly to the velocity of the robot\'s end-effector (Cartesian space).'
      },
      {
        id: 'q1_3',
        question: 'Which linear algebra concept is fundamental to spatial transformations and 3D rotations in robotics?',
        options: ['Singular Value Decomposition (SVD)', 'Eigenvalues and Eigenvectors', 'Matrix Multiplication (Dot Products)', 'All of the above'],
        correctIndex: 3,
        explanation: 'Linear algebra is the language of multidimensional systems. Matrix multiplication applies rotations and translations, eigenvectors find principal axes, and SVD is used for calibration and data reduction.'
      }
    ],
    resources: [
      { title: 'Classical Mechanics', platform: 'Book (John R. Taylor)', url: 'https://uscibooks.aip.org/books/classical-mechanics/', cost: 'Paid', description: 'The conceptual foundation for robot dynamics. Do not skip the Lagrangian/Hamiltonian chapters.', type: 'book' },
      { title: 'Essence of Linear Algebra', platform: 'YouTube (3Blue1Brown)', url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab', cost: 'Free', description: 'Visual intuition for matrices, vectors, and transformations.', type: 'video' },
      { title: 'Numerical Methods for Engineers', platform: 'Book (Chapra & Canale)', url: 'https://www.mheducation.com/highered/product/numerical-methods-engineers-chapra-canale/M9780073397924.html', cost: 'Paid', description: 'The bridge from closed-form math to executable code.', type: 'book' },
      { title: 'Introduction to Linear Algebra', platform: 'Book (Gilbert Strang)', url: 'https://math.mit.edu/~gs/linearalgebra/', cost: 'Paid', description: 'The single highest-leverage math course in this entire roadmap.', type: 'book' }
    ]
  },
  {
    id: 'phase-2',
    num: 2,
    title: 'Core Systems & Mechatronics',
    subtitle: 'Hardware Integration Phase',
    timeCommitment: '9-10 Months',
    shortDescription: 'Transition to 32-bit ARM microcontrollers, design custom PCBs, and build a sensor-fused autonomous ground rover.',
    badge: 'Hardware Engineer',
    color: 'text-teal-600 border-teal-200 bg-teal-50',
    accentColor: 'teal',
    sections: [
      {
        title: 'Electronics & Avionics',
        topics: [
          {
            id: 'p2_stm32',
            title: 'Microcontrollers & ARM Cortex-M',
            description: 'STM32 bare-metal C/C++, registers, and interrupts.',
            details: 'STM32\'s ARM Cortex-M line is what real flight controllers run. Treat Arduino as training wheels and master real-time interfacing, hardware timers, and DMA.',
            conceptKey: 'ARM Cortex',
            textbook: 'Making Embedded Systems — Elecia White / Embedded Systems — Valvano',
            notes: 'White for practical patterns, Valvano for real-time rigor. STM32\'s ARM Cortex-M line is what real flight controllers (including Pixhawk) actually run.',
            learningObjectives: ['Transition from 8-bit Arduino to 32-bit ARM','Configure hardware timers, interrupts, and DMA','Write bare-metal C/C++ firmware'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p2_pcb',
            title: 'PCB Design with KiCad',
            description: 'Schematic capture, board layout, and signal integrity.',
            details: 'KiCad is free, open-source, and industry-capable. Learn to turn breadboards into custom flight-worthy PCBs with proper ground planes.',
            conceptKey: 'KiCad PCB',
            textbook: 'KiCad Official Documentation / Contextual Electronics',
            notes: 'KiCad is free, open-source, and genuinely industry-capable. No reason to pay for Altium Designer yet.',
            learningObjectives: ['Design multi-layer PCBs for mixed-signal systems','Perform schematic capture and component selection','Ensure signal integrity and proper grounding'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p2_sensors',
            title: 'Sensors & State Estimation (IMUs & LiDAR)',
            description: 'IMUs, LiDAR, and Kalman/Complementary filtering.',
            details: 'Interface with IMUs (MPU6050/BNO055) and LiDAR. Apply stochastic processes to build Kalman filters that fuse raw, noisy sensor readings into stable state estimates.',
            conceptKey: 'Sensor Fusion',
            textbook: 'Optimal State Estimation — Dan Simon',
            notes: 'This is where your Phase 1 stochastic processes work pays off directly. IMUs: MPU6050 -> BNO055 -> VectorNav. LiDAR: RPLidar -> RealSense -> Ouster 3D.',
            learningObjectives: ['Interface with digital IMUs and encoders','Implement Kalman and Complementary filters','Process raw LiDAR and depth camera data'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p2_protocols',
            title: 'Communication Protocols (I2C, SPI, CAN, MAVLink, DDS)',
            description: 'I2C, SPI, UART, CAN bus, and MAVLink.',
            details: 'CAN bus is for robust multi-node comms; MAVLink specifically for drone telemetry; DDS as the transport underlying ROS 2.',
            conceptKey: 'Avionics Bus',
            textbook: 'Serial Communication Protocols Reference Manuals',
            notes: 'CAN bus for robust multi-node comms; MAVLink specifically for drone telemetry; DDS as the transport underlying ROS2.',
            learningObjectives: ['Implement chip-to-chip I2C and SPI','Design robust CAN bus networks for vehicles','Understand DDS for future ROS2 middleware integration'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p2_edge_networking',
            title: 'Edge Networking & CAN FD/Ethernet',
            description: 'High-bandwidth communication for modern vehicles.',
            details: 'Move beyond standard CAN to CAN FD and Automotive Ethernet. Critical for streaming high-bandwidth sensor data (like uncompressed video or raw LiDAR point clouds) across the vehicle network.',
            conceptKey: 'High-Speed Bus',
            textbook: 'Automotive Ethernet — Kirsten Matheus',
            notes: 'High-bandwidth communication for modern vehicles.',
            learningObjectives: ['Stream high-bandwidth sensor data over Ethernet','Compare CAN FD with classical CAN','Implement deterministic network routing'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          }
        ]
      },
      {
        title: 'Mechatronics & Control Theory',
        topics: [
          {
            id: 'p2_actuators',
            title: 'Actuators & BLDC Motors',
            description: 'Brushless DC motors, ESCs, and steppers.',
            details: 'Actuators turn calculations into physical motion. Master electric brushless DC (BLDC) motors which are standard for drones.',
            conceptKey: 'Actuators',
            textbook: 'Mechatronics: Electronic Control Systems — Bolton',
            notes: 'Brushed DC → servo → brushless DC (BLDC) + ESC (standard for drones) → stepper motors (precision positioning).',
            learningObjectives: ['Select and interface appropriate actuators','Control BLDC motors via Electronic Speed Controllers (ESCs)','Achieve precision positioning with stepper motors'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p2_pid',
            title: 'Classical Control Theory (PID)',
            description: 'Proportional, Integral, and Derivative control loops.',
            details: 'Master continuous feedback loops. Learn to tune PID gains for motors and understand Ziegler-Nichols tuning methods.',
            formula: 'u(t) = K_p e(t) + K_i \\int_0^t e(\\tau) d\\tau + K_d \\frac{de(t)}{dt}',
            conceptKey: 'PID Control',
            textbook: 'Feedback Control of Dynamic Systems — Franklin, Powell',
            notes: 'Master continuous feedback loops.',
            learningObjectives: ['Design Proportional, Integral, and Derivative control loops','Tune PID gains using Ziegler-Nichols and heuristics','Implement digital PID in C++'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p2_dynamics',
            title: 'System Modeling & Digital Twins',
            description: 'Creating mathematical models of physical plants in MATLAB.',
            details: 'Before running code on hardware, model the mechanical system in Simulink. Validate that your PID loop can stabilize the digital twin first.',
            conceptKey: 'Simulink',
            textbook: 'System Dynamics — Ogata',
            notes: 'MATLAB/Simulink (control) → NVIDIA Omniverse (physics) → Siemens NX/Simcenter (enterprise).',
            learningObjectives: ['Create mathematical models of physical plants','Simulate dynamics in MATLAB/Simulink','Validate control loops against digital twins'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p2_automation',
            title: 'Industrial Automation & OPC-UA',
            description: 'PLCs, SCADA, and Industry 4.0 interoperability.',
            details: 'OPC-UA is the technical core of Industry 4.0, connecting shop-floor devices to enterprise systems.',
            conceptKey: 'Industry 4.0',
            textbook: 'Industrial Automation standards and OPC Foundation',
            notes: 'PLCs (Siemens S7-1200), SCADA basics. OPC-UA is the actual technical core of \'Industry 4.0\' beyond the buzzword.',
            learningObjectives: ['Program industrial PLCs','Understand SCADA architecture','Implement OPC-UA for enterprise interoperability'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p2_foc',
            title: 'Field-Oriented Control (FOC)',
            description: 'Advanced, highly efficient motor commutation.',
            details: 'Move past basic six-step commutation. Implement FOC to precisely control the magnetic flux in BLDC motors, maximizing torque efficiency and enabling buttery-smooth robotic movements.',
            conceptKey: 'FOC',
            textbook: 'Electric Motor Drives: Modeling, Analysis, and Control — Krishnan',
            notes: 'Advanced, highly efficient motor commutation.',
            learningObjectives: ['Understand Clark and Park transformations','Control magnetic flux in BLDC motors precisely','Maximize torque efficiency for robotics'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          }
        ]
      },
      {
        title: 'Embedded Software Architecture',
        topics: [
          {
            id: 'p2_rtos',
            title: 'Real-Time Operating Systems (RTOS)',
            description: 'FreeRTOS, preemptive scheduling, priority inversion.',
            details: 'Learn preemptive scheduling and priority inversion. Determinism is required for flight control loops—a delayed interrupt can crash a drone.',
            conceptKey: 'FreeRTOS',
            textbook: 'Real-Time Concepts for Embedded Systems — Qing Li',
            notes: 'Determinism is required for flight control loops—a delayed interrupt can crash a drone.',
            learningObjectives: ['Configure FreeRTOS tasks and queues','Manage preemptive scheduling','Prevent priority inversion and deadlocks'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p2_sw_standards',
            title: 'Software Engineering Standards',
            description: 'SIL/HIL testing, DO-178C, and MISRA C.',
            details: 'Configuration management is strictly enforced. Master Software-in-the-Loop (SIL) and Hardware-in-the-Loop (HIL) testing, safety-critical MISRA C/C++ coding guidelines, and DO-178C awareness.',
            conceptKey: 'Coding Standards',
            textbook: 'MISRA C/C++ Guidelines, DO-178C Documentation',
            notes: 'Safety-critical coding guidelines.',
            learningObjectives: ['Enforce MISRA C/C++ compliance','Understand DO-178C certification paths','Implement strict configuration management'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p2_testing',
            title: 'Software/Hardware-in-the-Loop (SITL/HITL)',
            description: 'Testing flight code safely against a simulation.',
            details: 'Learn to inject simulated sensor data into physical microcontrollers to validate state machine transitions and control laws without risking physical hardware.',
            conceptKey: 'SITL/HITL',
            textbook: 'Simulation-Based Engineering Practices',
            notes: 'Testing flight code safely against a simulation.',
            learningObjectives: ['Inject simulated sensor data into physical microcontrollers','Validate state machine transitions via simulation','Build automated regression testing pipelines'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p2_sys_arch',
            title: 'Advanced System Architecture',
            description: 'Multi-core processing, hypervisors, and fault tolerance.',
            details: 'Design robust architectures for mission-critical systems. Learn about isolating critical control tasks from non-critical logging tasks using hypervisors on multi-core SoCs.',
            conceptKey: 'Architecture',
            textbook: 'Embedded Systems Architecture — Tammy Noergaard',
            notes: 'Multi-core processing, hypervisors, and fault tolerance.',
            learningObjectives: ['Design robust architectures for mission-critical systems','Isolate critical control tasks from non-critical logging','Deploy real-time hypervisors on multi-core SoCs'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          }
        ]
      }
    ],
    project: {
      id: 'proj-2',
      title: 'Sensor-Fused Autonomous Rover',
      description: 'Build a ground rover (chassis + BLDC or geared DC motors + motor driver) instrumented with an IMU, wheel encoders, and ultrasonic or LiDAR obstacle sensing. Run a complementary or Kalman-filter state estimator on an STM32, with a simple ground-station telemetry link. This is deliberately the bridge toward the SLAM-capable rover you proposed — Phase 3 extends this exact platform rather than starting over.',
      objective: 'Build a ground rover chassis with BLDC or geared DC motors. Instrument it with an IMU, wheel encoders, and ultrasonic/LiDAR sensing. Run a state estimator on an STM32 with a simple ground-station telemetry link.',
      materials: [
        'STM32 Nucleo or Black Pill board',
        'Rover chassis with geared DC/BLDC motors',
        'Motor driver (H-Bridge or ESC)',
        'MPU6050/BNO055 IMU & Wheel Encoders',
        'RPLidar A1 or Ultrasonic sensors'
      ],
      milestone: 'The rover accurately tracks its state (position, velocity, orientation) using sensor fusion and transmits telemetry to a ground station via a radio link.',
      steps: [
        'Assemble the rover chassis and wire the motors to the STM32 via motor drivers.',
        'Read raw IMU and wheel encoder data using STM32 hardware peripherals (I2C, Timers).',
        'Implement a Kalman filter or complementary filter in C++ to fuse the encoder and IMU data for accurate odometry.',
        'Write an RTOS task to run the control loop at a deterministic 100Hz.',
        'Implement a UART-based telemetry link to stream the estimated state to a PC.'
      ],
      codeTemplate: {
        filename: 'rover_kalman.cpp',
        language: 'cpp',
        code: `// Simplified 1D Kalman Filter for Rover Velocity Estimation
// Fuses noisy wheel encoder velocity with IMU acceleration

class KalmanFilter1D {
private:
    float x_est; // State estimate (velocity)
    float p_est; // Estimate uncertainty (variance)
    float q;     // Process noise variance (acceleration model confidence)
    float r;     // Measurement noise variance (encoder noise)
    float dt;    // Time step

public:
    KalmanFilter1D(float process_noise, float meas_noise, float time_step) {
        q = process_noise;
        r = meas_noise;
        dt = time_step;
        x_est = 0.0f;
        p_est = 1.0f;
    }

    // Predict state using IMU acceleration
    void predict(float imu_accel) {
        // x = x + a * dt
        x_est = x_est + (imu_accel * dt);
        // p = p + q
        p_est = p_est + q;
    }

    // Update state using Encoder velocity measurement
    void update(float enc_vel) {
        // Kalman Gain
        float k = p_est / (p_est + r);
        // Update estimate with measurement
        x_est = x_est + k * (enc_vel - x_est);
        // Update uncertainty
        p_est = (1.0f - k) * p_est;
    }

    float getVelocity() const { return x_est; }
};

// Usage inside an RTOS Task (100Hz)
// KalmanFilter1D kf(0.01, 0.1, 0.01);
// kf.predict(read_imu_accel());
// kf.update(read_encoder_velocity());
// current_velocity = kf.getVelocity();`
      }
    },
    quizzes: [
      {
        id: 'q2_1',
        question: 'Why is an RTOS (Real-Time Operating System) essential for flight controllers compared to standard Linux or Windows?',
        options: ['It requires less battery power.', 'It guarantees deterministic task execution times, preventing high-priority control loops from missing deadlines.', 'It has better graphics drivers for cameras.', 'It automatically writes C++ code.'],
        correctIndex: 1,
        explanation: 'An RTOS provides deterministic preemptive scheduling. In aerospace, missing a 5ms control loop deadline isn\'t just lag; it causes the vehicle to crash.'
      },
      {
        id: 'q2_2',
        question: 'What is the purpose of Hardware-in-the-Loop (HIL) testing?',
        options: ['Testing the physical strength of the drone frame with weights.', 'Running actual flight software on the real physical microprocessor, but feeding it simulated sensor data from a PC to test logic safely.', 'Writing code directly on the motors.', 'Testing the 3D printer hardware before printing.'],
        correctIndex: 1,
        explanation: 'HIL testing connects the actual flight computer hardware to a simulation. The computer thinks it is flying, allowing safe validation of embedded software timing and logic without risking a physical crash.'
      }
    ],
    resources: [
      { title: 'Making Embedded Systems', platform: 'Book (Elecia White)', url: 'https://learning.oreilly.com/library/view/making-embedded-systems/9781449308889/', cost: 'Paid', description: 'Practical patterns for embedded software architecture, hardware interfacing, and debugging.', type: 'book' },
      { title: 'Optimal State Estimation', platform: 'Book (Dan Simon)', url: 'https://www.wiley.com/en-us/Optimal+State+Estimation%3A+Kalman%2C+H+Infinity%2C+and+Nonlinear+Approaches-p-9780471708582', cost: 'Paid', description: 'Where stochastic processes pay off directly. In-depth guide to Kalman filtering and estimation theory.', type: 'book' },
      { title: 'KiCad Documentation', platform: 'KiCad.org', url: 'https://docs.kicad.org/', cost: 'Free', description: 'Official documentation for the industry-capable open-source PCB design tool.', type: 'doc' }
    ]
  },
  {
    id: 'phase-3',
    num: 3,
    title: 'Software, AI & Autonomy',
    subtitle: 'ROS 2 & Edge Autonomy',
    timeCommitment: '6-8 Months (leveraging prior SWE)',
    shortDescription: 'Master ROS 2, apply deep learning for edge perception, and coordinate decentralized multi-robot swarms.',
    badge: 'Autonomy Architect',
    color: 'text-amber-600 border-amber-200 bg-amber-50',
    accentColor: 'amber',
    sections: [
      {
        title: 'Robotics Middleware & Simulation',
        topics: [
          {
            id: 'p3_ros2',
            title: 'ROS2 & Middleware',
            description: 'Nodes, Topics, Services, Actions, and the DDS middleware.',
            details: 'Understand how ROS 2 orchestrates modular robotic systems. Learn how Data Distribution Service (DDS) allows real-time, peer-to-peer data streaming without a central master node.',
            conceptKey: 'ROS 2 DDS',
            textbook: 'ROS2 Jazzy Jalisco Official Documentation',
            notes: 'Learn nodes/topics/services/actions, the DDS middleware underneath, and ros2_control for hardware interfacing. Conceptually close to async agent orchestration but adds hardware timing constraints.',
            learningObjectives: ['Understand ROS2 pub/sub architecture','Write ROS2 nodes in Python (rclpy) and C++','Interface hardware with ros2_control'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p3_cpp_ros',
            title: 'Modern C++ & Python for Robotics',
            description: 'Writing safe, real-time executors and pub/sub nodes.',
            details: 'Write high-performance control nodes using rclcpp (C++) and rapid prototyping/ML nodes using rclpy (Python).',
            conceptKey: 'ROS 2 SDK',
            textbook: 'Effective Modern C++ — Scott Meyers',
            notes: 'Most of ROS2\'s performance-critical code is modern C++; your existing coursework foundation gives you a head start. Use rclpy for Python bindings.',
            learningObjectives: ['Master modern C++ memory management (smart pointers)','Write high-performance ROS2 nodes in C++','Bridge Python prototyping with C++ deployment'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p3_gazebo',
            title: 'Simulation (Gazebo & Isaac Sim)',
            description: 'Gazebo Harmonic and NVIDIA Isaac Sim.',
            details: 'Design URDF/SDF models, integrate physics plugins, and test autonomy logic in Gazebo before deploying to physical robots.',
            conceptKey: 'Gazebo SITL',
            textbook: 'Gazebo Harmonic & NVIDIA Isaac Sim Documentation',
            notes: 'Gazebo Harmonic (general-purpose) vs. NVIDIA Isaac Sim (GPU-accelerated, photorealistic, built for synthetic data generation and AI-heavy perception work).',
            learningObjectives: ['Build URDF/SDF models of robots','Simulate physics accurately in Gazebo','Generate synthetic training data in Isaac Sim'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p3_dds_tuning',
            title: 'DDS & Network Tuning',
            description: 'Optimizing network transport for real-time robotic swarms.',
            details: 'Dive deep into ROS 2 DDS implementations (eProsima Fast DDS, Cyclone DDS). Tune QoS profiles for reliability, durability, and deadline guarantees to ensure critical messages are never dropped.',
            conceptKey: 'DDS Tuning',
            textbook: 'DDS Vendor Documentation (FastDDS, CycloneDDS)',
            notes: 'ROS2\'s pub-sub/DDS architecture adds hardware timing constraints your LangGraph work never had to deal with.',
            learningObjectives: ['Configure Quality of Service (QoS) profiles','Tune DDS parameters for high-bandwidth sensor data','Debug ROS2 network discovery issues'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          }
        ]
      },
      {
        title: 'AI & Edge Computing',
        topics: [
          {
            id: 'p3_neural_nets',
            title: 'Computer Vision & ML Fundamentals',
            description: 'CNNs, object detection, and visual perception pipelines.',
            details: 'Train neural networks for visual odometry, obstacle detection, and semantic segmentation using PyTorch.',
            conceptKey: 'PyTorch CV',
            textbook: 'Deep Learning — Goodfellow / Deep Learning for Vision Systems — Elgendy',
            notes: 'Computer-vision-specific deep learning. Classical/probabilistic robotics AI is deterministic; this is transformer/CNN-based AI.',
            learningObjectives: ['Train and deploy Convolutional Neural Networks (CNNs)','Implement object detection and semantic segmentation','Optimize models for real-time inference'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p3_edge_ai',
            title: 'Edge Deployment (NVIDIA Jetson)',
            description: 'NVIDIA Jetson, TensorRT, quantization, and ONNX.',
            details: 'Deploy AI models locally on constrained processors. Use TensorRT for inference optimization to hit real-time frame rates.',
            conceptKey: 'Edge AI',
            textbook: 'NVIDIA Jetson Documentation (Orin Nano/AGX Orin, Jetson Thor)',
            notes: 'TensorRT for inference optimization, ONNX for interop, quantization/pruning to fit models on constrained hardware. Jetson Thor is the flagship for \'physical AI\'.',
            learningObjectives: ['Deploy models to Jetson edge devices','Optimize inference speed with TensorRT','Apply quantization and pruning techniques'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p3_fpga',
            title: 'FPGA & Hardware Acceleration',
            description: 'Xilinx Zynq, Vitis, deterministic low-latency compute.',
            details: 'FPGAs matter where you need deterministic, low-latency, radiation-tolerant compute. A GPU\'s non-determinism is a liability in space/defense contexts.',
            conceptKey: 'FPGA',
            textbook: 'Digital Design and Computer Architecture — Harris & Harris',
            notes: 'Xilinx Vivado/Vitis. FPGAs matter specifically where you need deterministic, low-latency, radiation-tolerant compute — a GPU\'s non-determinism is a liability in space/defense.',
            learningObjectives: ['Understand FPGA vs CPU/GPU architectures','Program basic hardware blocks using Vitis/Vivado','Accelerate latency-critical loops on Zynq SoCs'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p3_cyber_security',
            title: 'Robotics Cyber Security',
            description: 'Cryptography, PKI, and access control for robotics.',
            details: 'Secure robot communication networks. Implement SROS2 to prevent packet sniffing and malicious node injection in defense environments.',
            conceptKey: 'SROS2',
            textbook: 'ROS2 SROS Documentation',
            notes: 'Securing edge nodes and DDS traffic from interception or spoofing.',
            learningObjectives: ['Implement SROS2 for secure communication','Encrypt DDS traffic','Harden edge devices against intrusion'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p3_reinforcement_learning',
            title: 'Reinforcement Learning for Control',
            description: 'Training agents to interact with dynamic environments.',
            details: 'Use Proximal Policy Optimization (PPO) and Soft Actor-Critic (SAC) to train robots to walk, fly, or manipulate objects purely through trial-and-error simulation, before transferring the policy to hardware.',
            conceptKey: 'RL Control',
            textbook: 'Reinforcement Learning: An Introduction — Sutton & Barto',
            notes: 'Useful for complex continuous control where PID/MPC falls short (e.g. legged locomotion).',
            learningObjectives: ['Formulate MDPs for robotic tasks','Train policies using PPO/SAC in Isaac Sim','Transfer learned policies from sim-to-real'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          }
        ]
      },
      {
        title: 'Swarm Intelligence & Navigation',
        topics: [
          {
            id: 'p3_swarm_theory',
            title: 'Swarm Intelligence & Multi-Robot Coordination',
            description: 'Distributed consensus, flocking models, market-based allocation.',
            details: 'Learn how to coordinate multiple robots without a central master. Shares conceptual DNA with multi-agent LLM orchestration but constrained by physical bandwidth limits.',
            conceptKey: 'Swarms',
            textbook: 'Swarm Intelligence: From Natural to Artificial Systems — Bonabeau et al.',
            notes: 'Distributed consensus algorithms, flocking/boids models, market-based task allocation, decentralized SLAM. Multi-robot coordination conceptual DNA.',
            learningObjectives: ['Implement flocking and boids models','Design decentralized task-allocation schemes','Understand distributed consensus algorithms'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p3_slam',
            title: 'Simultaneous Localization and Mapping (SLAM)',
            description: 'Simultaneous Localization and Mapping.',
            details: 'Classical/probabilistic robotics AI. Implement real-time SLAM (Cartographer or EKF-SLAM) to map unknown environments without relying on GPS.',
            conceptKey: 'SLAM',
            textbook: 'Probabilistic Robotics — Thrun, Burgard, Fox',
            notes: 'Implement real-time SLAM using slam_toolbox or Cartographer. Optionally hand-roll an EKF-SLAM implementation.',
            learningObjectives: ['Understand EKF and particle filter SLAM','Deploy slam_toolbox on real hardware','Build 2D/3D occupancy grid maps'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p3_planning',
            title: 'Path Planning & Navigation',
            description: 'A*, Dijkstra, RRT*, and the ROS 2 Navigation stack.',
            details: 'Implement algorithms to find the optimal path from A to B while avoiding obstacles on an occupancy grid map.',
            conceptKey: 'Path Planning',
            textbook: 'Planning Algorithms — Steven M. LaValle',
            notes: 'A*, Dijkstra, RRT, and RRT* algorithms for spatial navigation.',
            learningObjectives: ['Implement graph-search algorithms (A*)','Use sampling-based planners (RRT*) for high DOF','Integrate Nav2 stack in ROS2'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p3_avoidance',
            title: 'Obstacle Avoidance & Local Trajectory',
            description: 'Local costmaps and DWA (Dynamic Window Approach).',
            details: 'Map unknown environments dynamically. Use local costmaps and DWA (Dynamic Window Approach) to swerve around dynamic obstacles.',
            conceptKey: 'Obstacle Avoidance',
            textbook: 'ROS2 Nav2 Documentation',
            notes: 'Dynamic Window Approach (DWA) and TEB Local Planner.',
            learningObjectives: ['Implement reactive obstacle avoidance','Tune local planner parameters','Handle dynamic obstacles in real-time'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p3_probabilistic',
            title: 'Probabilistic Robotics AI',
            description: 'Managing uncertainty in perception and action.',
            details: 'Delve into the mathematics of uncertainty. Master Bayes filters, particle filters (Monte Carlo Localization), and Information Theory to allow robots to reason about what they don\'t know.',
            conceptKey: 'Bayes Filter',
            textbook: 'Probabilistic Robotics — Thrun',
            notes: 'Kalman filters, particle filters, SLAM — deterministic estimation theory, a different discipline from transformer-based AI.',
            learningObjectives: ['Model uncertainty in sensor measurements','Implement Monte Carlo Localization (MCL)','Apply Bayes filters to robot state estimation'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          }
        ]
      }
    ],
    project: {
      id: 'proj-3',
      title: 'SLAM-Capable Rover Swarm (Edge-Deployed)',
      description: 'Extend the Phase 2 rover with LiDAR/Camera running ROS 2 and SLAM on a Jetson, coordinated in a swarm.',
      objective: 'Upgrade the Phase 2 rover with an NVIDIA Jetson running ROS 2. Implement real-time SLAM using LiDAR and deploy a vision model. As a stretch goal, coordinate 2-3 rovers to jointly map an environment.',
      materials: [
        'Phase 2 Rover Chassis + STM32',
        'NVIDIA Jetson (Nano/Orin) Companion Computer',
        'RPLidar or Intel RealSense Camera',
        'ROS 2 (Jazzy) & Micro-ROS for STM32 integration'
      ],
      milestone: 'Rover autonomously explores and maps a room using SLAM, detecting objects with an edge-optimized PyTorch model, sharing map data with a central node or other rovers.',
      steps: [
        'Bridge the STM32 to the Jetson using Micro-ROS to expose rover velocity commands as ROS 2 topics.',
        'Integrate a LiDAR ROS 2 node and configure the `slam_toolbox` to generate a 2D occupancy grid map.',
        'Train a PyTorch object detection model, optimize it with TensorRT, and run it on the Jetson GPU stream.',
        'Implement a navigation stack (Nav2) to allow the rover to autonomously path-plan to waypoints in the SLAM map.',
        'Stretch: Use ROS 2 multi-machine networking to share SLAM map segments between multiple rovers.'
      ],
      codeTemplate: {
        filename: 'rover_nav_goal.py',
        language: 'python',
        code: `# ROS 2 Action Client to send Nav2 Goals
import rclpy
from rclpy.node import Node
from rclpy.action import ActionClient
from nav2_msgs.action import NavigateToPose
from geometry_msgs.msg import PoseStamped

class RoverNavigator(Node):
    def __init__(self):
        super().__init__('rover_navigator')
        self._action_client = ActionClient(self, NavigateToPose, 'navigate_to_pose')

    def send_goal(self, x, y, theta_w):
        goal_msg = NavigateToPose.Goal()
        
        pose = PoseStamped()
        pose.header.frame_id = 'map'
        pose.header.stamp = self.get_clock().now().to_msg()
        pose.pose.position.x = x
        pose.pose.position.y = y
        pose.pose.orientation.w = theta_w
        
        goal_msg.pose = pose
        
        self.get_logger().info(f'Sending goal: x={x}, y={y}')
        self._action_client.wait_for_server()
        self._send_goal_future = self._action_client.send_goal_async(goal_msg)
        self._send_goal_future.add_done_callback(self.goal_response_callback)

    def goal_response_callback(self, future):
        goal_handle = future.result()
        if not goal_handle.accepted:
            self.get_logger().error('Goal rejected :(')
            return
        self.get_logger().info('Goal accepted :)')
        self._get_result_future = goal_handle.get_result_async()
        self._get_result_future.add_done_callback(self.get_result_callback)

    def get_result_callback(self, future):
        result = future.result().result
        self.get_logger().info('Navigation completed.')
        rclpy.shutdown()

def main():
    rclpy.init()
    navigator = RoverNavigator()
    navigator.send_goal(2.5, -1.0, 1.0)
    rclpy.spin(navigator)

if __name__ == '__main__':
    main()`
      }
    },
    quizzes: [
      {
        id: 'q3_1',
        question: 'What is the specific architectural role of the Data Distribution Service (DDS) layer in ROS 2?',
        options: [
          'It compiles the physical firmware on ARM microcontrollers.',
          'It provides high-speed, decentralized, peer-to-peer data discovery and transmission with customizable Quality of Service (QoS) configurations, removing the need for a central ROS master.',
          'It is a high-level 3D graphics rendering plugin.',
          'It manages the battery distribution network on modern electric aircraft.'
        ],
        correctIndex: 1,
        explanation: 'ROS 2 utilizes DDS (Data Distribution Service) as its standard middleware. DDS allows nodes to dynamically discover each other and communicate in a completely decentralized, peer-to-peer fashion, with tailored Quality of Service (QoS) parameters.'
      },
      {
        id: 'q3_2',
        question: 'Under rapid path planning, how does the sampling-based RRT* (Rapidly-exploring Random Tree Star) algorithm differ from the standard RRT algorithm?',
        options: [
          'It only runs on relational SQL databases.',
          'RRT* incorporates a path-rewriting step that continuously optimizes and converges toward the shortest, lowest-cost trajectory as more samples are gathered, whereas basic RRT stops at the first path found.',
          'RRT* is designed exclusively for circular orbital paths.',
          'RRT* does not support collision check matrices.'
        ],
        correctIndex: 1,
        explanation: 'While standard RRT simply searches for the first viable path connecting start to goal, RRT* continuously rewrites and reassesses neighbor tree branches to find the mathematically optimal (shortest and smoothest) trajectory.'
      },
      {
        id: 'q3_3',
        question: 'Why is Secure ROS 2 (SROS2) critical when designing defense-oriented autonomous UAS platforms?',
        options: [
          'It makes the drone immune to radar detection systems.',
          'It enforces cryptographic authentication and encryption for all ROS 2 nodes, topics, and services, preventing rogue devices from eavesdropping or publishing malicious flight commands.',
          'It optimizes PyTorch model architectures automatically.',
          'It prevents battery cells from draining during offboard hovering.'
        ],
        correctIndex: 1,
        explanation: 'SROS2 provides robust cybersecurity overlays to ROS 2 systems. It introduces PKI (Public Key Infrastructure) certificates and access controls to ensure only authorized nodes can publish, subscribe, or send commands.'
      }
    ],
    resources: [
      { title: 'Probabilistic Robotics', platform: 'Book (Sebastian Thrun et al.)', url: 'http://www.probabilistic-robotics.org/', cost: 'Paid', description: 'The absolute classic textbook detailing robotic state estimation, localization, mapping, SLAM, and particle filters.', type: 'book' },
      { title: 'Practical Deep Learning for Coders', platform: 'Fast.ai', url: 'https://course.fast.ai/', cost: 'Free', description: 'Deep, hands-on learning curriculum for mastering neural networks, convolutional training, and real-world PyTorch deployments.', type: 'interactive' },
      { title: 'Articulated Robotics: ROS 2 & Gazebo Series', platform: 'YouTube (Josh Newans)', url: 'https://www.youtube.com/c/ArticulatedRobotics', cost: 'Free', description: 'Practical, visual, and highly comprehensive guide to setting up ROS 2 workspaces, TF2 transforms, and Gazebo models.', type: 'video' },
      { title: 'Introduction to Autonomous Mobile Robots (2nd Ed)', platform: 'Book (Roland Siegwart et al.)', url: 'https://mitpress.mit.edu/9780262015356/introduction-to-autonomous-mobile-robots/', cost: 'Paid', description: 'Comprehensive guide to kinematics, perception sensors, localization (EKF), and path planning.', type: 'book' }
    ]
  },
  {
    id: 'phase-4',
    num: 4,
    title: 'Aerospace Specialization & Advanced Autonomy',
    subtitle: 'Mastery Phase',
    timeCommitment: '12-15 Months (15-20 hrs/week)',
    shortDescription: 'Pushing scientific boundaries. Deploy decentralized drone swarms, simulate Multi-Agent Reinforcement Learning (MARL), program orbital astrodynamics, and design radiation-hardened spacecraft avionics.',
    badge: 'Curriculum Master',
    color: 'text-rose-600 border-rose-200 bg-rose-50',
    accentColor: 'rose',
    sections: [
      {
        title: 'UAS & Autonomous Aerial Robotics',
        topics: [
          {
            id: 'p4_gnc',
            title: 'Guidance, Navigation, and Control (GNC)',
            description: 'Extended Kalman Filters (EKF2), state estimation, and 6-DoF dynamics.',
            details: 'Master the core flight control loop. Study 6-DoF rigid-body equations of motion, aircraft aerodynamics, attitude parameterizations (quaternions and Euler angles), and the Extended Kalman Filter (EKF2) which fuses GPS, IMU, and compass readings to calculate state vectors under high vibration.',
            formula: '\\mathbf{q} = \\cos(\\frac{\\theta}{2}) + \\sin(\\frac{\\theta}{2}) (u_x\\mathbf{i} + u_y\\mathbf{j} + u_z\\mathbf{k})',
            conceptKey: 'GNC Flight',
            textbook: 'Small Unmanned Aircraft: Theory and Practice — Beard & McLain',
            notes: 'The standard text; ships with a full MATLAB/Simulink simulation framework, extremely hands-on. Bridge from Classical PID → state-space/LQR → nonlinear control basics; Feedback Control of Dynamic Systems.',
            learningObjectives: ['Design state-space controllers (LQR/LQG)','Implement 6-DOF flight dynamics models','Integrate IMU/GPS data with Extended Kalman Filters'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p4_propulsion',
            title: 'Aerodynamics & Advanced Propulsion Systems',
            description: 'Compressible aerodynamics, supersonic airfoils, and jet propulsion.',
            details: 'Explore advanced flight dynamics. Study compressible flow, shockwave physics, supersonic airfoil designs, gas turbine combustion engines, rocket propulsion equations, and propeller blade-element theory (BET) to optimize thrust and battery limits on heavy-lift drone configurations.',
            conceptKey: 'Propulsion',
            textbook: 'Fundamentals of Aerodynamics — John Anderson / Aircraft Propulsion — Farokhi',
            notes: 'Electric propulsion practically (motor/ESC/prop matching, battery C-ratings). As of 2026, semi-solid-state batteries (roughly 350–420 Wh/kg) are the mainstream choice for serious industrial UAVs.',
            learningObjectives: ['Calculate delta-v and specific impulse','Analyze thermodynamic cycles of jet engines','Optimize electric propulsion matching (Motor/ESC/Prop)'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p4_flight_ops',
            title: 'UAS Flight Operations & SITL Testing',
            description: 'PX4 flight stacks, MAVLink, QGroundControl, and automated testing.',
            details: 'Learn to design and execute safe flight operations. Study flight controller software stacks (PX4 and ArduPilot), the MAVLink telemetry protocol, mission planning in QGroundControl, and implementing automated Software-in-the-Loop (SITL) regression tests inside Jenkins/GitHub Actions to catch control bugs.',
            conceptKey: 'Flight Ops',
            textbook: 'Pixhawk running PX4 (v1.17+) or ArduPilot firmware',
            notes: 'Both are real, flight-proven, open-source codebases. Reading and contributing to PX4 or ArduPilot source is one of the highest-value learning exercises.',
            learningObjectives: ['Configure and tune open-source flight stacks','Run SITL/HITL physics simulations','Execute safe real-world flight test profiles'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p4_hypersonics',
            title: 'Hypersonics & Re-entry Vehicles',
            description: 'Thermal protection, plasma blackout, and scramjets.',
            details: 'Model the extreme heating and aerodynamic shifts experienced beyond Mach 5. Learn the fundamentals of scramjet propulsion and dealing with communications blackout due to plasma sheath formation.',
            conceptKey: 'Hypersonics',
            textbook: 'Hypersonic and High Temperature Gas Dynamics — John D. Anderson',
            notes: 'Specialized aero-thermodynamics for vehicles re-entering the atmosphere or flying Mach 5+.',
            learningObjectives: ['Analyze shock waves and high-speed flow','Calculate aerodynamic heating loads','Understand thermal protection systems (TPS)'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          }
        ]
      },
      {
        title: 'Space Robotics & Astrodynamics',
        topics: [
          {
            id: 'p4_orbit',
            title: 'Orbital Mechanics & Astrodynamics',
            description: 'Kepler\'s laws, Hohmann orbital transfers, inclination, and ADCS.',
            details: 'Master the mathematics of moving through space vacuum. Study Newtonian gravitation, Keplerian orbital parameters, satellite state vectors, Hohmann transfers, orbital inclination adjustments, and spacecraft Attitude Determination and Control Systems (ADCS) using reaction wheels and star trackers.',
            formula: 'v = \\sqrt{\\mu \\left(\\frac{2}{r} - \\frac{1}{a}\\right)} \\quad (\\text{Vis-Viva Equation})',
            conceptKey: 'Orbital Math',
            textbook: 'Orbital Mechanics for Engineering Students — Curtis / Fundamentals of Astrodynamics — Bate',
            notes: 'From Kepler\'s laws to Hohmann transfers, interplanetary trajectories, and orbital perturbations. Modern MATLAB-integrated vs classic rigorous Dover edition.',
            learningObjectives: ['Calculate orbital elements from state vectors','Design orbital maneuvers (Hohmann transfers)','Model J2 perturbations and orbital decay'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p4_space_hard',
            title: 'Space Robotics & Radiation Hardening',
            description: 'Manipulators in microgravity, thermal cycling, vacuum, and TMR.',
            details: 'Designing robots for space requires extreme ruggedization. Study zero-g contact dynamics, robotic arm manipulators, orbital thermal cycles, high-vacuum material outgassing, and galactic cosmic rays. Learn how to design hardware-level Triple Modular Redundancy (TMR) systems to survive radiation-induced Single Event Upsets (SEUs).',
            conceptKey: 'Space Systems',
            textbook: 'Spacecraft Systems Engineering — Fortescue, Stark, Swinerd',
            notes: 'Space robotics specifics: Manipulator dynamics in microgravity, space-rated actuators, docking/berthing mechanisms. NASA Technical Reports Server (NTRS) is excellent for primary-source depth.',
            learningObjectives: ['Design thermal control systems for vacuum','Select radiation-hardened components for SEU mitigation','Engineer manipulator dynamics for microgravity'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p4_space_syseng',
            title: 'Space Systems Engineering',
            description: 'Launch vehicle integration, link budgets, and power budgets.',
            details: 'Design satellite constellations from a systems perspective. Calculate RF link budgets for ground stations, size solar arrays (power budgets), and manage orbital debris mitigation.',
            conceptKey: 'Systems Eng',
            textbook: 'NASA\'s Core Flight System (cFS)',
            notes: 'cFS is an open-source flight software framework that has actually flown on real missions. Domestic pathway: SUPARCO (Pakistan\'s national space agency) is your direct domestic entry point.',
            learningObjectives: ['Apply the V-model to aerospace projects','Develop missions using NASAs Core Flight System (cFS)','Define CONOPS and system requirements'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          }
        ]
      },
      {
        title: 'Swarm Intelligence & Collaborative Autonomy',
        topics: [
          {
            id: 'p4_boids',
            title: 'Decentralized Swarm Coordination',
            description: 'Craig Reynolds\' Boids model (cohesion, alignment, separation) and consensus.',
            details: 'Remove single points of failure. Study decentralized coordination algorithms based on biological flocking (Craig Reynolds\' Boids model: Separation, Cohesion, and Alignment). Learn consensus algorithms and peer-to-peer relative collision avoidance to coordinate massive, resilient drone formations.',
            conceptKey: 'Swarms',
            textbook: 'Swarm Intelligence: From Natural to Artificial Systems',
            notes: 'Boids (flocking), ant colony optimization, and decentralized decision-making for drone swarms.',
            learningObjectives: ['Implement Reynolds Boids algorithm','Design decentralized collision avoidance','Simulate multi-agent formation control'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p4_marl',
            title: 'Multi-Agent Reinforcement Learning (MARL)',
            description: 'MAPPO, QMIX, collaborative target mapping, and defense formations.',
            details: 'Train collaborative AI networks. Study Multi-Agent Reinforcement Learning (MARL), where individual drone policies are trained to coordinate complex defense missions. Master decentralized execution with centralized training algorithms (MAPPO, QMIX) using PyTorch and PettingZoo environments.',
            formula: 'Q_{\\text{tot}}(\\mathbf{s}, \\mathbf{a}) = f(Q_1(s_1, a_1), \\dots, Q_N(s_N, a_N))',
            conceptKey: 'MARL AI',
            textbook: 'Multi-Agent Machine Learning: A Reinforcement Approach',
            notes: 'Training multiple AI agents to collaborate or compete in shared environments.',
            learningObjectives: ['Formulate Multi-Agent MDPs','Implement centralized training with decentralized execution','Resolve multi-agent reward assignment'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          }
        ]
      },
      {
        title: 'Ethics, Regulations & Emerging Tech',
        topics: [
          {
            id: 'p4_regulations',
            title: 'Aviation Regulations & Space Law',
            description: 'FAA Part 107, EASA categories, and the Outer Space Treaty.',
            details: 'Autonomous flight must be legally compliant. Master regulatory frameworks: FAA Part 107 (commercial drone rules), EASA Open/Specific categories, SORA risk assessments, and international Space Law (including the Outer Space Treaty of 1967 and liability conventions governing orbital assets).',
            conceptKey: 'Regulations',
            textbook: 'FAA FAR Part 107 / Outer Space Treaty',
            notes: 'Navigating airspace restrictions, ITAR/EAR export controls, and international space treaties.',
            learningObjectives: ['Understand FAA airspace classifications','Navigate ITAR/EAR export compliance','Apply the Outer Space Treaty principles'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p4_ethics',
            title: 'Defense AI Ethics & Autonomous Weapons',
            description: 'Human-in-the-loop, safety bounds, and defense AI standards.',
            details: 'Unmanned military assets require deep ethical guardrails. Study Department of Defense (DoD) ethical principles for AI, understanding Human-in/on/out-of-the-loop systems, the Geneva Conventions regarding autonomous targeting, and implementing hardware-level safety gates to prevent runaway autonomous action.',
            conceptKey: 'Ethics',
            textbook: 'DoD Directive 3000.09 (Autonomy in Weapon Systems)',
            notes: 'Critical thinking on lethal autonomous weapons systems (LAWS) and AI safety in defense.',
            learningObjectives: ['Evaluate AI safety in safety-critical systems','Understand human-in-the-loop requirements','Analyze ethical implications of autonomy'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p4_emerging_tech',
            title: 'Emerging Technologies & Space Frontiers',
            description: 'Quantum sensing, solid-state batteries, and structural cells.',
            details: 'Prepare for the next wave of innovation. Study emerging technologies: solid-state battery cells (doubling drone endurance), quantum gyros and gravimeters (for navigation in GPS-denied environments), solar-powered high-altitude pseudo-satellites (HAPS), and carbon-fiber structural battery panels.',
            conceptKey: 'Emerging Tech',
            textbook: 'AIAA / IEEE Aerospace Research Papers',
            notes: 'In-situ resource utilization (ISRU), quantum sensing, and nuclear thermal propulsion.',
            learningObjectives: ['Evaluate quantum sensors for PNT','Analyze ISRU architectures for lunar missions','Understand nuclear thermal propulsion concepts'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          },
          {
            id: 'p4_adv_integration',
            title: 'Advanced Systems Integration',
            description: 'System-of-systems engineering and digital engineering.',
            details: 'Synthesize the entire curriculum. Combine space-based assets, high-altitude UAVs, and ground swarms into a cohesive System-of-Systems (SoS) architecture using digital engineering models.',
            conceptKey: 'SoS Integration',
            textbook: 'Systems Architecture — Crawley',
            notes: 'Bringing together mechanical, electrical, software, and AI systems into a single cohesive vehicle.',
            learningObjectives: ['Manage multidisciplinary system interfaces','Optimize Size, Weight, and Power (SWaP)','Execute a comprehensive system design review'],
            subModules: ['Introduction', 'Core Concepts', 'Advanced Topics', 'Applications'],
            prerequisites: ['Previous Phase Core Topics']
          }
        ]
      }
    ],
    project: {
      id: 'proj-4',
      title: 'Flight Controller From Scratch',
      description: 'Design and build a complete custom flight controller rather than just flashing PX4 onto a Pixhawk: select and wire your own sensor stack (IMU + barometer + GPS) on an STM32, write your own sensor fusion (an Extended Kalman Filter or a Madgwick filter — implement it yourself, don\'t import a library you don\'t understand), implement a cascaded PID stabilization loop, bench-test on a thrust stand, then flight-test on a small quadcopter frame. This is the single best integrator project in the whole roadmap — it forces GNC theory, embedded systems, control theory, and hands-on fabrication into one working artifact, and it directly honors what you proposed.',
      objective: 'Configure a simulated Gazebo virtual ruins scenario spawning 5 separate quadcopters running PX4. Write a decentralized ROS 2 coordination node deployed on each drone that executes a collaborative area sweep. If any single drone experiences a critical motor failure or radio jamming, the remaining drones must detect the drop and dynamically recalculate search spacing to secure coverage.',
      materials: [
        'Development Computer running Linux (Ubuntu 22.04 LTS native preferred)',
        'ROS 2 Humble / Iron installation',
        'Gazebo Ignition (Fortress/Garden) simulation engine',
        'PX4-Autopilot software stack with Gazebo multi-vehicle plugins',
        'VS Code or similar C++/Python editor'
      ],
      milestone: 'Launch a swarm of 5 drones in Gazebo. Demonstrate automated takeoff, synchronized formation flight, collaborative area scanning, automated fault detection, and real-time path re-routing to cover a lost agent\'s zone.',
      steps: [
        'Write a ROS 2 launch file that initializes 5 separate drone instances with offsets in a virtual Gazebo landscape.',
        'Implement peer-to-peer publisher and subscriber nodes to share GPS locations and tracking boundaries between active agents.',
        'Apply Reynolds\' boids rules (separation for collision avoidance, cohesion for radio proximity, and alignment for directional search sweeps).',
        'Create a telemetry-monitoring monitor script that artificially "terminates" the virtual flight loop of drone 3.',
        'Program a decentralized self-healing protocol: upon noticing drone 3\'s telemetry timeout, the closest remaining agents recalculate their separation fields to stretch and cover the unmapped coordinates.'
      ],
      codeTemplate: {
        filename: 'swarm_coordination.py',
        language: 'python',
        code: `# ROS 2 Python Node for Decentralized Swarm Flight & Self-Healing
# Deployed on each drone in the swarm to manage peer-to-peer collision avoidance
# and assume unmapped search zones in the event of team hardware failures.

import rclpy
from rclpy.node import Node
from geometry_msgs.msg import Point
from px4_msgs.msg import TrajectorySetpoint
import numpy as np

class SwarmAgentNode(Node):
    def __init__(self, agent_id, total_agents):
        super().__init__(f'swarm_agent_{agent_id}')
        self.id = agent_id
        self.total_agents = total_agents
        
        # Peer-to-peer subscriptions to keep track of neighbor telemetry
        self.neighbor_positions = {}
        self.neighbor_heartbeats = {}
        self.subs = []
        
        for idx in range(1, total_agents + 1):
            if idx != self.id:
                topic = f'/agent_{idx}/local_position'
                self.subs.append(self.create_subscription(
                    Point, topic, self.get_neighbor_callback(idx), 10
                ))
                
        # Self-localization and controller output
        self.self_pos_sub = self.create_subscription(Point, f'/agent_{self.id}/local_position', self.self_pos_callback, 10)
        self.setpoint_pub = self.create_publisher(TrajectorySetpoint, f'/agent_{self.id}/in/trajectory_setpoint', 10)
        
        self.timer = self.create_timer(0.05, self.control_loop) // 20Hz Loop
        self.self_pos = np.array([0.0, 0.0, 0.0])
        self.active_fleet_size = total_agents

    def get_neighbor_callback(self, idx):
        def callback(msg):
            self.neighbor_positions[idx] = np.array([msg.x, msg.y, msg.z])
            self.neighbor_heartbeats[idx] = self.get_clock().now().nanoseconds / 1e9
        return callback

    def self_pos_callback(self, msg):
        self.self_pos = np.array([msg.x, msg.y, msg.z])

    def control_loop(self):
        now = self.get_clock().now().nanoseconds / 1e9
        
        # Self-healing: identify dead or jammed agents (silent for more than 2.0s)
        dead_agents = []
        for idx, last_seen in list(self.neighbor_heartbeats.items()):
            if now - last_seen > 2.0:
                dead_agents.append(idx)
                if idx in self.neighbor_positions:
                    del self.neighbor_positions[idx]
                del self.neighbor_heartbeats[idx]
                
        if dead_agents:
            self.get_logger().warn(f"[SWARM ENGINE] Agent(s) {dead_agents} down. Re-routing search grids!")
            
        # Reynolds flocking vectors
        separation_force = np.array([0.0, 0.0, 0.0])
        cohesion_force = np.array([0.0, 0.0, 0.0])
        safety_threshold = 4.5 # Keep 4.5 meters distance
        
        if len(self.neighbor_positions) > 0:
            center_of_mass = np.array([0.0, 0.0, 0.0])
            for idx, pos in self.neighbor_positions.items():
                center_of_mass += pos
                
                # Separation: push away if closer than safety threshold
                displacement = self.self_pos - pos
                distance = np.linalg.norm(displacement)
                if distance < safety_threshold and distance > 0.1:
                    separation_force += (displacement / distance) * (safety_threshold - distance)
                    
            # Cohesion: pull gently towards center of active team members
            center_of_mass /= len(self.neighbor_positions)
            cohesion_force = (center_of_mass - self.self_pos) * 0.08
            
        # Standard patrol slot along grid
        target_patrol_x = self.id * 8.0 
        
        # Self-healing search adjustment: if Agent 3 is dead, shift slot to cover its area
        if 3 in dead_agents and self.id > 3:
            target_patrol_x -= 4.0 # Shift left to close the sensor gap
            
        # Combine dynamic forces with patrol goal vector
        target_velocity = separation_force * 1.4 + cohesion_force * 0.4
        target_velocity[0] += (target_patrol_x - self.self_pos[0]) * 0.25 # grid drift
        
        # Publish velocity vectors to autopilot controller
        setpoint = TrajectorySetpoint()
        setpoint.vx = float(target_velocity[0])
        setpoint.vy = float(target_velocity[1])
        setpoint.vz = float(target_velocity[2])
        self.setpoint_pub.publish(setpoint)

def main(args=None):
    rclpy.init(args=args)
    node = SwarmAgentNode(agent_id=1, total_agents=5)
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()`
      }
    },
    quizzes: [
      {
        id: 'q4_1',
        question: 'Under Reynolds\' biological flocking (Boids) algorithm, which steering force balances relative orientation to align an agent\'s heading with neighboring flockmates?',
        options: ['Cohesion', 'Alignment', 'Separation', 'Vis-Viva Attraction'],
        correctIndex: 1,
        explanation: 'Alignment is the steering force that directs an agent to align its velocity direction with the average heading of nearby flockmates, ensuring synchronized group motion.'
      },
      {
        id: 'q4_2',
        question: 'Which equation dictates the velocity required at any point in a Keplerian elliptical orbit to determine Hohmann transfer delta-V burns?',
        options: ['Navier-Stokes Equation', 'Lorentz Transformation', 'Vis-Viva Equation', 'Euler-Bernoulli Beam Equation'],
        correctIndex: 2,
        explanation: 'The Vis-Viva equation (v^2 = \\mu(2/r - 1/a)) represents the conservation of mechanical energy and dictates orbital velocity at a distance r for any satellite with semi-major axis a.'
      },
      {
        id: 'q4_3',
        question: 'What is the physical mechanism of a Single Event Upset (SEU) in space electronics, and how is it mitigated?',
        options: [
          'A thermal explosion caused by motor failure, mitigated by aluminum heat sinks.',
          'An electrostatic charge that drains LiPo batteries, mitigated by solid-state components.',
          'A radiation cosmic-ray strike flipping a silicon memory bit, mitigated by software/hardware Triple Modular Redundancy (TMR).',
          'A physical micrometeroid collision, mitigated by Kevlar shield layers.'
        ],
        correctIndex: 2,
        explanation: 'A Single Event Upset (SEU) occurs when ionizing radiation strikes a silicon memory cell, flipping its logical bit. This is mitigated through Triple Modular Redundancy (TMR), which runs three identical circuits in parallel and takes a majority vote to correct single errors.'
      }
    ],
    resources: [
      { title: 'Orbital Mechanics for Engineering Students (4th Ed)', platform: 'Book (Howard D. Curtis)', url: 'https://www.sciencedirect.com/book/9780081021330/orbital-mechanics-for-engineering-students', cost: 'Paid', description: 'The absolute standard academic reference for astrodynamics, trajectory designs, Kepler orbits, and spacecraft attitude control.', type: 'book' },
      { title: 'Aircraft Control and Simulation (3rd Edition)', platform: 'Book (Stevens, Lewis et al.)', url: 'https://www.wiley.com/en-us/Aircraft+Control+and+Simulation%3A+Dynamics%2C+Controls+Design%2C+and+Autonomous+Systems%2C+3rd+Edition-p-9781118870983', cost: 'Paid', description: 'In-depth classic detailing 6-DoF dynamics, wind shear, feedback controls, and computer simulation coding.', type: 'book' },
      { title: 'NASA Open Source Software Catalog', platform: 'NASA.gov', url: 'https://software.nasa.gov/', cost: 'Free', description: 'Access and download actual flight-ready rocket calculations, thermal simulators, and orbital solvers directly from NASA.', type: 'doc' },
      { title: 'Swarm Intelligence', platform: 'Book (James Kennedy & Russell C. Eberhart)', url: 'https://www.sciencedirect.com/book/9781558605954/swarm-intelligence', cost: 'Paid', description: 'Deep, scientific foundation in biological swarm patterns, particle swarms, optimization, and decentralized robotics.', type: 'book' }
    ]
  }

  
  ,
  {
    id: 'phase-5',
    num: 5,
    title: 'Critical Gaps: The Lateral Curriculum',
    subtitle: 'From Hobbyist to Professional',
    timeCommitment: 'Continuous Integration',
    shortDescription: 'The lateral skills that decide whether an engineer gets hired into defense/industry roles or stalls out as a strong hobbyist. This bridges the gap between studying these fields and actually shipping working, certifiable, ethically-defensible systems.',
    badge: 'Professional Engineer',
    color: 'text-purple-600 border-purple-200 bg-purple-50',
    accentColor: 'purple',
    sections: [
      {
        title: 'Systems Engineering & MBSE',
        topics: [
          {
            id: 'p5_systems_eng',
            title: 'Systems Engineering & MBSE',
            description: 'Individual component mastery means very little without the ability to integrate math, physics, electronics, software, and aero into one working system.',
            details: 'Core concepts include requirements engineering & traceability, the V-model, trade studies (weighted decision matrices), V&V, and Interface Control Documents (ICDs). MBSE (Model-Based Systems Engineering) with SysML is increasingly a hard requirement in defense/aerospace RFPs.',
            conceptKey: 'Systems Engineering',
            textbook: 'NASA Systems Engineering Handbook / INCOSE Systems Engineering Handbook',
            notes: 'MBSE with SysML (Cameo Systems Modeler). Core concepts: V-model, trade studies, V&V, Interface Control Documents (ICDs).',
            learningObjectives: ['Write real requirements documents and ICDs', 'Execute trade studies with weighted decision matrices', 'Apply Model-Based Systems Engineering (MBSE) principles'],
            subModules: ['Requirements Engineering', 'The V-model', 'Verification & Validation (V&V)', 'Model-Based Systems Engineering (MBSE)']
          }
        ]
      },
      {
        title: 'Software Engineering Standards',
        topics: [
          {
            id: 'p5_swe_standards',
            title: 'Git, Testing, RTOS, DO-178C',
            description: 'Configuration management, HIL/SIL testing, and safety-critical coding standards.',
            details: 'Aerospace configuration management is strict (traceable builds, signed releases). Testing requires Software-in-the-Loop (SIL) and Hardware-in-the-Loop (HIL). Real-time Operating Systems (FreeRTOS, Zephyr, VxWorks) enforce preemptive scheduling. DO-178C is the software certification standard for airborne systems.',
            conceptKey: 'SWE Standards',
            textbook: 'DO-178C / MISRA C/C++ Guidelines',
            notes: 'SIL/HIL testing is standard practice. FreeRTOS, Zephyr, VxWorks, QNX for RTOS. Mars Pathfinder priority-inversion bug is a canonical case study.',
            learningObjectives: ['Implement Software-in-the-Loop (SIL) and Hardware-in-the-Loop (HIL) testing', 'Understand DO-178C criticality levels and MC/DC coverage', 'Manage strict configuration with traceable builds and signed releases'],
            subModules: ['Configuration Management (Git)', 'Unit & Integration Testing (SIL/HIL)', 'RTOS (FreeRTOS, Zephyr)', 'DO-178C & MISRA C/C++']
          }
        ]
      },
      {
        title: 'Regulatory & Ethics',
        topics: [
          {
            id: 'p5_regulations_ethics',
            title: 'UAS Law, Export Control, AI Ethics',
            description: 'Navigating aviation regulations, space law, export compliance, and defense AI ethics.',
            details: 'UAS regulations (FAA Part 107, EASA, Pakistan PCAA). Space law (Outer Space Treaty, Artemis Accords). Export controls (ITAR, EAR) restrict transfer of technical data. Defense AI ethics revolves around DoD Directive 3000.09 and "meaningful human control" in autonomous weapon systems.',
            conceptKey: 'Regulation & Ethics',
            textbook: 'Outer Space Treaty / DoD Directive 3000.09',
            notes: 'UAS Regulations (FAA Part 107, EASA, Pakistan PCAA Class I-V). ITAR/EAR export controls. Defense AI ethics (meaningful human control, dual-use dilemma).',
            learningObjectives: ['Navigate restrictive local UAS flight regulations (e.g., PCAA)', 'Understand ITAR/EAR export controls and career implications', 'Analyze the dual-use dilemma and meaningful human control in defense AI'],
            subModules: ['UAS Regulation (FAA, EASA, PCAA)', 'Space Law (Outer Space Treaty, Artemis Accords)', 'Export Control (ITAR, EAR)', 'Defense AI Ethics & DoD Dir 3000.09']
          }
        ]
      },
      {
        title: 'Emerging Tech (5-10 Year Horizon)',
        topics: [
          {
            id: 'p5_emerging_tech',
            title: 'Quantum Sensing & Advanced Batteries',
            description: 'Technologies shaping the next decade of autonomous systems.',
            details: 'Quantum sensing (cold-atom interferometry) for GPS-denied navigation. Semi-solid-state batteries (~350-420 Wh/kg) are the current mainstream choice for industrial UAVs. Neuromorphic computing (event-based cameras) and additive manufacturing for rocket propulsion are reshaping edge AI and rapid iteration.',
            conceptKey: 'Emerging Tech',
            textbook: 'Industry Research & Whitepapers',
            notes: 'Quantum sensing for GPS-denied navigation. Semi-solid-state batteries (~350-420 Wh/kg). Neuromorphic computing and event-based cameras. Additive manufacturing for propulsion.',
            learningObjectives: ['Evaluate quantum sensors for GPS-denied environments', 'Assess semi-solid-state batteries for UAS endurance', 'Understand neuromorphic computing for low-power edge AI'],
            subModules: ['Quantum Sensing for Navigation', 'Advanced Battery Chemistry', 'Neuromorphic Computing', 'Additive Manufacturing & Hypersonics']
          }
        ]
      }
    ],
    project: {
      id: 'proj5',
      title: 'Systems Engineering Capstone',
      description: 'Write a real requirements document + ICD for one of your own capstone projects above. This is rarely self-taught and instantly signals professionalism to anyone reviewing your portfolio.',
      objective: 'Demonstrate the ability to design an aerospace system following strict systems engineering standards.',
      materials: ['NASA Systems Engineering Handbook', 'SysML Tooling', 'Previous Capstone Projects'],
      milestone: 'Completed Requirements Document & ICD',
      steps: [
        'Select a previous capstone project (e.g., Flight Controller From Scratch).',
        'Draft a comprehensive requirements document outlining functional and non-functional specifications.',
        'Create an Interface Control Document (ICD) detailing mechanical, electrical, and software interfaces.',
        'Validate requirements against the original design.'
      ],
      codeTemplate: {
        filename: 'requirements.md',
        language: 'markdown',
        code: `# System Requirements Document
## 1. Scope
Define system boundaries.

## 2. Functional Requirements
- SYS-FUN-01: The system shall...

## 3. Interfaces
- ICD-01: I2C bus shall operate at 400kHz.
`
      }
    },
    quizzes: [],
    resources: []
  }

  ,
  {
    id: 'phase-6',
    num: 6,
    title: 'Real-World Credibility & Grand Capstone',
    subtitle: 'Validation & Integration',
    timeCommitment: 'Ongoing',
    shortDescription: 'Building professional signal through competitions, open-source, and a final heterogeneous air-ground coordinated autonomy capstone.',
    badge: 'Industry Ready',
    color: 'text-indigo-600 border-indigo-200 bg-indigo-50',
    accentColor: 'indigo',
    sections: [
      {
        title: 'Building Real-World Credibility',
        topics: [
          {
            id: 'p6_credibility',
            title: 'Competitions & Open Source',
            description: 'The professional signal comes from external validation.',
            details: 'Competitions like AIAA DBF and NUST NERC (Pakistan\'s largest robotics competition) are natural targets. Contributing to PX4, ArduPilot, and ROS2 core packages is a high-signal portfolio item.',
            conceptKey: 'Validation',
            textbook: 'Open-Source Codebases (PX4, ArduPilot)',
            notes: 'IEEE and AIAA student memberships give access to papers and chapters. Domestic context: SUPARCO, NUST, IST, GIKI.',
            learningObjectives: ['Compete in national/international robotics competitions', 'Contribute to flight-critical open-source codebases', 'Engage with professional aerospace bodies'],
            subModules: ['Competitions (NUST NERC, AIAA DBF)', 'Open-Source (PX4, ROS2)', 'Professional Bodies', 'Domestic Institutional Context']
          }
        ]
      },
      {
        title: 'Closing Notes & Calibration',
        topics: [
          {
            id: 'p6_closing',
            title: 'Calibration and Industry Realities',
            description: 'Honest calibrations for the 4-year journey.',
            details: 'Compress familiar software fundamentals and spend time on physics/hardware. Defense AI/export control realities mean calibrating career targets accurately. Treat hardware/software categories as stable, but update specific tools as they evolve.',
            conceptKey: 'Career Strategy',
            notes: 'From-zero baseline roadmap. US-defense-prime roles are structurally closed to non-US-persons. Hardware generations drift; focus on categories.',
            learningObjectives: ['Calibrate learning based on existing strengths', 'Navigate international hiring constraints', 'Adapt to evolving technology stacks'],
            subModules: ['Roadmap Compression', 'Export Control Realities', 'Technology Drift']
          }
        ]
      }
    ],
    project: {
      id: 'proj6',
      title: 'The Grand Capstone: Air-Ground Coordinated Autonomy',
      description: 'Have the Phase 4 UAV survey an area and share a live map with the Phase 3 ground rover swarm, which then navigates autonomously using that shared map. Heterogeneous air-ground coordinated autonomy.',
      objective: 'Integrate multi-domain autonomy (manned-unmanned teaming) into a working physical system.',
      materials: ['Phase 3 Rover Swarm', 'Phase 4 UAV', 'ROS2 multi-agent network'],
      milestone: 'Successful heterogeneous air-ground autonomous mission',
      steps: [
        'Deploy Phase 4 UAV to perform aerial surveying and mapping.',
        'Stream map data to Phase 3 ground rover(s) over a shared ROS2 network.',
        'Enable ground rover to autonomously navigate based on the UAV-provided map.',
        'Apply systems-engineering discipline to ensure reliable integration.'
      ],
      codeTemplate: {
        filename: 'mission_control.py',
        language: 'python',
        code: `import rclpy
from rclpy.node import Node
from nav_msgs.msg import OccupancyGrid
from geometry_msgs.msg import PoseStamped

class MissionControl(Node):
    def __init__(self):
        super().__init__('mission_control')
        self.map_sub = self.create_subscription(OccupancyGrid, '/uav/global_map', self.map_cb, 10)
        self.rover_goal_pub = self.create_publisher(PoseStamped, '/rover/goal_pose', 10)

    def map_cb(self, msg):
        self.get_logger().info('Received map from UAV. Computing rover goals...')
        # Task allocation and path planning logic here

def main(args=None):
    rclpy.init(args=args)
    mc = MissionControl()
    rclpy.spin(mc)
    mc.destroy_node()
    rclpy.shutdown()`
      }
    },
    quizzes: [],
    resources: []
  }
];
