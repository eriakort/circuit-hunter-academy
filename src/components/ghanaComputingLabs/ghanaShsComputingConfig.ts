/**
 * Routes every one of the 52 Ghana NaCCA SHS 1-3 Computing mission IDs
 * (`ghcomputing`, `ghcomputing2`, `ghcomputing3`) to an interactive lab mode.
 */

export type GhanaShsComputingFamily = 'arch' | 'logic' | 'network' | 'webai';

export type GhanaShsComputingMode =
  // Family 1: Architecture, Memory, Hardware & Software/OS
  | 'bits-ascii'
  | 'cache-memory'
  | 'cpu-buses'
  | 'hardware-roles'
  | 'software-os'
  | 'main-memory'
  | 'mass-storage'
  // Family 2: Logic, ALU Arithmetic, Coding & Data Structures
  | 'logic-gates'
  | 'boolean-simplify'
  | 'binary-add-sub'
  | 'shift-rotate'
  | 'barcodes-qr'
  | 'data-structures'
  | 'algorithms-flow'
  | 'python-calc'
  // Family 3: Networks, Topologies, Databases & Cyber Security
  | 'networks-scope'
  | 'topologies'
  | 'media-config'
  | 'databases'
  | 'cyber-security'
  | 'phishing'
  // Family 4: Web Design, E-Commerce & AI / Machine Learning
  | 'web-wireframes'
  | 'web-editors-media'
  | 'ecommerce'
  | 'machine-learning'
  | 'ai-compare';

export interface GhanaShsComputingSpec {
  family: GhanaShsComputingFamily;
  mode: GhanaShsComputingMode;
  title: string;
  subtitle: string;
  note: string;
  focus?: string;
}

const SPECS: Record<string, Omit<GhanaShsComputingSpec, 'family'>> = {
  // === SHS 1 (15 missions) ===
  'gh-comp-ss1-bit-patterns': {
    mode: 'bits-ascii',
    title: 'Bit Pattern & ASCII Explorer',
    subtitle: 'Toggle the 8 bits in one byte to inspect binary place values and ASCII characters.',
    note: 'Every bit carries a power-of-two place value from 128 down to 1; 8 bits form 1 byte.'
  },
  'gh-comp-ss1-cache-memory': {
    mode: 'cache-memory',
    title: 'Cache Memory & Latency Simulator',
    subtitle: 'Compare L1/L2/L3 cache hits against RAM and storage fetches during browser tasks.',
    note: 'Keeping frequent browser instructions in cache removes slow fetches from RAM or disk.'
  },
  'gh-comp-ss1-cpu-parts': {
    mode: 'cpu-buses',
    focus: 'cycle',
    title: 'CPU Components & Machine Cycle Stepper',
    subtitle: 'Step through Fetch, Decode, Execute and Store across the CU, ALU and Registers.',
    note: 'The Control Unit fetches and decodes; the ALU computes; Registers hold active values.'
  },
  'gh-comp-ss1-buses-architectures': {
    mode: 'cpu-buses',
    focus: 'arch',
    title: 'System Buses & Computer Architecture Studio',
    subtitle: 'Compare Von Neumann shared-bus flow against Harvard split buses and embedded mode.',
    note: 'Address, data and control buses connect the CPU to memory; Harvard keeps program and data apart.'
  },
  'gh-comp-ss1-hardware-components': {
    mode: 'hardware-roles',
    focus: 'components',
    title: 'Hardware Signal & Port Inspector',
    subtitle: 'Follow data through peripherals, motherboard buses, CPU and storage.',
    note: 'Hardware components cooperate over internal buses and external I/O ports.'
  },
  'gh-comp-ss1-hardware-categories': {
    mode: 'hardware-roles',
    focus: 'categories',
    title: 'Five Hardware Categories Workshop',
    subtitle: 'Test how input, processing, output, storage and communication devices collaborate.',
    note: 'Every computer device falls into one of five core hardware categories.'
  },
  'gh-comp-ss1-software-types': {
    mode: 'software-os',
    focus: 'layers',
    title: 'Software Layers Explorer',
    subtitle: 'Inspect how application, programming and system software sit above hardware.',
    note: 'System software bridges hardware resources so applications and code tools can run.'
  },
  'gh-comp-ss1-networks-basics': {
    mode: 'networks-scope',
    focus: 'basics',
    title: 'Network Packet Delivery Lab',
    subtitle: 'Send data packets between devices across switches, routers and transmission links.',
    note: 'Networks link devices using rules (protocols) so files and messages arrive intact.'
  },
  'gh-comp-ss1-network-types': {
    mode: 'networks-scope',
    focus: 'types',
    title: 'LAN, MAN & WAN Coverage Explorer',
    subtitle: 'Switch network scale from a classroom LAN to city MAN and global WAN links.',
    note: 'Network scale determines cabling, ownership, latency and router gateways.'
  },
  'gh-comp-ss1-data-structures-intro': {
    mode: 'data-structures',
    focus: 'intro',
    title: 'Organised vs Unsorted Data Lab',
    subtitle: 'Compare searching unordered notes against structured lists and indexed tables.',
    note: 'Choosing the right structure reduces search steps and keeps data tidy.'
  },
  'gh-comp-ss1-data-structure-types': {
    mode: 'data-structures',
    focus: 'types',
    title: 'Array, Stack (LIFO) & Queue (FIFO) Workbench',
    subtitle: 'Push, pop, enqueue and index elements interactively to test structure rules.',
    note: 'Arrays access by index; stacks pop the newest item (LIFO); queues serve the oldest (FIFO).'
  },
  'gh-comp-ss1-algorithms': {
    mode: 'algorithms-flow',
    focus: 'devcycle',
    title: 'Program Development Cycle & Algorithm Tester',
    subtitle: 'Step through Define, Plan, Code, Test and Maintain on a practical school problem.',
    note: 'A clear finite algorithm avoids ambiguity before a single line of code is written.'
  },
  'gh-comp-ss1-flowcharts-pseudocode': {
    mode: 'algorithms-flow',
    focus: 'flowchart',
    title: 'Flowchart, Pseudocode & Python Tracer',
    subtitle: 'Adjust the input score and watch decisions trace through flowchart, pseudocode and Python.',
    note: 'Flowchart diamonds represent conditions; rectangles show processing steps.'
  },
  'gh-comp-ss1-web-components': {
    mode: 'web-wireframes',
    focus: 'components',
    title: 'Web Page Structure Inspector',
    subtitle: 'Toggle headings, navigation links, text, images and footer blocks on a live sample page.',
    note: 'Semantic headings, clear menus and alt text make pages easy to scan and accessible.'
  },
  'gh-comp-ss1-wireframes': {
    mode: 'web-wireframes',
    focus: 'wireframe',
    title: 'Wireframe Layout Planner',
    subtitle: 'Switch between wireframe blueprint mode and styled preview while arranging zones.',
    note: 'Wireframes test layout hierarchy and navigation flow before adding colours or media.'
  },

  // === SHS 2 (15 missions) ===
  'gh-comp-ss2-logic-gates': {
    mode: 'logic-gates',
    title: 'Logic Gate & Truth Table Lab',
    subtitle: 'Toggle inputs A and B and swap AND, OR, NOT, NAND and XOR gates.',
    note: 'Digital circuits decide outputs from 0/1 voltage states using standard truth tables.'
  },
  'gh-comp-ss2-boolean-simplify': {
    mode: 'boolean-simplify',
    title: 'Boolean Algebra Simplification Studio',
    subtitle: 'Compare an unsimplified gate expression against its equivalent simplified circuit.',
    note: 'Simplifying Boolean expressions reduces gate count, cost and power consumption.'
  },
  'gh-comp-ss2-arithmetic-ops': {
    mode: 'binary-add-sub',
    focus: 'addsub',
    title: 'Binary Arithmetic & Two’s Complement Lab',
    subtitle: 'Add or subtract 4-bit binary numbers and inspect carries bit by bit.',
    note: 'Binary addition follows 1 + 1 = 0 carry 1; subtraction uses borrow or two’s complement.'
  },
  'gh-comp-ss2-barcodes-qr': {
    mode: 'barcodes-qr',
    title: 'Barcode & QR Code Scanner Simulator',
    subtitle: 'Generate 1D stripes or a 2D QR pattern and scan it to decode product data.',
    note: '1D barcodes encode compact ID numbers; 2D QR codes store URLs with error correction.'
  },
  'gh-comp-ss2-software-os': {
    mode: 'software-os',
    focus: 'os-functions',
    title: 'Operating System Resource Manager',
    subtitle: 'Assign CPU time, RAM allocation, file storage and installer tasks via the OS.',
    note: 'The OS schedules processes, protects memory and installs applications safely.'
  },
  'gh-comp-ss2-topologies': {
    mode: 'topologies',
    focus: 'explore',
    title: 'Network Topology Explorer',
    subtitle: 'Inspect Star, Bus, Ring and Mesh layouts and count cable connections.',
    note: 'Each physical or logical topology balances cable cost against reliability.'
  },
  'gh-comp-ss2-network-design': {
    mode: 'networks-scope',
    focus: 'can-design',
    title: 'Campus (CAN), LAN, MAN & WAN Designer',
    subtitle: 'Design a school or business network by matching scope, switches and routers.',
    note: 'A Campus Area Network (CAN) joins nearby buildings across a university or school compound.'
  },
  'gh-comp-ss2-internet-connection': {
    mode: 'media-config',
    focus: 'isp',
    title: 'Internet Connection & DNS Path Lab',
    subtitle: 'Trace packets from a computer through router, modem, ISP and DNS to a website.',
    note: 'Your router uses a local gateway while DNS translates domain names into IP addresses.'
  },
  'gh-comp-ss2-main-memory': {
    mode: 'main-memory',
    title: 'RAM vs ROM Main Memory Explorer',
    subtitle: 'Cut power or launch apps to test volatile RAM against non-volatile ROM.',
    note: 'RAM holds active apps temporarily; ROM permanently stores boot firmware.'
  },
  'gh-comp-ss2-data-structures-apps': {
    mode: 'data-structures',
    focus: 'apps',
    title: 'Real-World Data Structure Matcher',
    subtitle: 'Test a browser Undo stack, clinic patient queue and class grade table.',
    note: 'Matching the structure to the real task keeps operations fast and predictable.'
  },
  'gh-comp-ss2-python-calculator': {
    mode: 'python-calc',
    title: 'Python Calculator Debugger',
    subtitle: 'Pick operands and operators, watch the Python code execute and guard against zero division.',
    note: 'Programs validate inputs such as divisor != 0 before performing arithmetic.'
  },
  'gh-comp-ss2-machine-learning': {
    mode: 'machine-learning',
    title: 'Crop Ripeness ML Training Lab',
    subtitle: 'Vary labelled training samples and decision threshold, then classify new fruit readings.',
    note: 'Machine learning models improve accuracy when trained on balanced, representative examples.'
  },
  'gh-comp-ss2-web-editors': {
    mode: 'web-editors-media',
    focus: 'gui',
    title: 'Web Page Editor & UI/UX Workbench',
    subtitle: 'Edit page sections, readable contrast and navigation cues while inspecting HTML.',
    note: 'Good UI/UX ensures visitors find information quickly on both phones and desktops.'
  },
  'gh-comp-ss2-ecommerce-page': {
    mode: 'ecommerce',
    focus: 'page',
    title: 'E-Commerce Product Page Studio',
    subtitle: 'Browse Ghanaian craft items, update cart quantities and check price totals.',
    note: 'Effective e-commerce pages combine clear product details, transparent pricing and cart feedback.'
  },
  'gh-comp-ss2-databases': {
    mode: 'databases',
    title: 'Relational Database Keys & Join Lab',
    subtitle: 'Link Students and Book Loans by StudentID and test referential integrity.',
    note: 'Primary keys uniquely identify rows; foreign keys link related records across tables.'
  },

  // === SHS 3 (22 missions) ===
  'gh-comp-ss3-logic-problems': {
    mode: 'logic-gates',
    focus: 'problem',
    title: 'Logic Gate Problem Solver',
    subtitle: 'Test a smart school-bell or farm-pump condition using combined logic gates.',
    note: 'Real control systems combine sensors using AND, OR and NOT conditions.'
  },
  'gh-comp-ss3-shift-rotate': {
    mode: 'shift-rotate',
    title: 'CPU Bit Shift & Rotate Workbench',
    subtitle: 'Apply logical shifts (SHL/SHR) and circular rotations (ROL/ROR) to an 8-bit register.',
    note: 'Left shifts multiply unsigned integers by 2; rotations wrap bits around without loss.'
  },
  'gh-comp-ss3-arithmetic-cpu': {
    mode: 'binary-add-sub',
    focus: 'overflow',
    title: 'ALU Arithmetic & Overflow Detector',
    subtitle: 'Test 4-bit operations that exceed register capacity and trigger carry or overflow flags.',
    note: 'When a result needs more bits than the register width, the ALU sets an overflow or carry flag.'
  },
  'gh-comp-ss3-os-utility': {
    mode: 'software-os',
    focus: 'utilities',
    title: 'OS Kernel & Utility Software Toolkit',
    subtitle: 'Run antivirus scans, disk cleanups, compression and backup utilities alongside the OS.',
    note: 'Utility programs maintain, protect and tune hardware performance.'
  },
  'gh-comp-ss3-os-install': {
    mode: 'software-os',
    focus: 'install',
    title: 'OS Installation Wizard Simulator',
    subtitle: 'Advance through hardware check, partitioning, file copying, drivers and account setup.',
    note: 'Always back up existing data before partitioning or formatting a system drive.'
  },
  'gh-comp-ss3-os-manage': {
    mode: 'software-os',
    focus: 'manage',
    title: 'OS Administration & Patch Console',
    subtitle: 'Manage user privileges, security updates, storage quotas and power settings.',
    note: 'Least-privilege accounts and timely security patches keep shared lab computers safe.'
  },
  'gh-comp-ss3-media-bandwidth': {
    mode: 'media-config',
    focus: 'bandwidth',
    title: 'Transmission Media & Bandwidth Calculator',
    subtitle: 'Switch between Cat6, Coaxial, Fibre Optic and Wi-Fi to see file transfer speed.',
    note: 'Bandwidth measures maximum data rate in Mbps/Gbps; attenuation limits cable reach.'
  },
  'gh-comp-ss3-net-security': {
    mode: 'cyber-security',
    focus: 'network',
    title: 'Network & Device Hardening Lab',
    subtitle: 'Toggle firewall rules, WPA3 encryption, backups and updates to lower device risk.',
    note: 'Layered safeguards protect both home devices and school networks.'
  },
  'gh-comp-ss3-two-designs': {
    mode: 'networks-scope',
    focus: 'compare-two',
    title: 'Dual Network Architecture Comparator',
    subtitle: 'Compare a small office LAN against a multi-campus scalable WAN + DMZ design.',
    note: 'Good network designs balance scalability, fault tolerance, bandwidth and budget.'
  },
  'gh-comp-ss3-net-configure': {
    mode: 'media-config',
    focus: 'router',
    title: 'Router, Switch & IP Addressing Lab',
    subtitle: 'Assign subnet mask, default gateway, DNS and WPA3 security on a classroom router.',
    note: 'Devices on the same subnet use switches locally and a default gateway to reach outside networks.'
  },
  'gh-comp-ss3-topology-compare': {
    mode: 'topologies',
    focus: 'faults',
    title: 'Topology Fault-Tolerance Simulator',
    subtitle: 'Break a link or central switch to observe which topologies keep communicating.',
    note: 'Mesh resists link breaks best at higher cost; Star isolates cable faults cleanly.'
  },
  'gh-comp-ss3-mass-storage': {
    mode: 'mass-storage',
    focus: 'classify',
    title: 'Mass Storage Media Classifier',
    subtitle: 'Inspect Magnetic (HDD), Solid-State (SSD/Flash) and Optical/Cloud storage mechanics.',
    note: 'Magnetic platters spin, SSDs use NAND flash chips with no moving parts, and optical discs use lasers.'
  },
  'gh-comp-ss3-storage-choice': {
    mode: 'mass-storage',
    focus: 'choose',
    title: 'Storage Capacity, Speed & Reliability Advisor',
    subtitle: 'Match school archive, video editing and portable lab workloads to the right storage medium.',
    note: 'Select storage by balancing speed (MB/s), cost per GB, portability and durability.'
  },
  'gh-comp-ss3-ai-concepts': {
    mode: 'ai-compare',
    focus: 'concepts',
    title: 'AI Pillars & Neural Layer Explorer',
    subtitle: 'Test how Machine Learning, Neural Networks and NLP process text and sensor inputs.',
    note: 'Weights inside neural layers adjust during training to recognise complex patterns.'
  },
  'gh-comp-ss3-ai-applications': {
    mode: 'ai-compare',
    focus: 'apps',
    title: 'Real-World AI Applications Sandbox',
    subtitle: 'Switch between crop leaf vision, Ghanaian language translation and voice assistants.',
    note: 'Modern AI combines perception, language models and decision confidence checks.'
  },
  'gh-comp-ss3-conventional-intelligent': {
    mode: 'ai-compare',
    focus: 'conventional',
    title: 'Conventional vs Intelligent Systems Lab',
    subtitle: 'Run normal and noisy inputs through fixed-rule code versus an adaptive ML model.',
    note: 'Conventional programs shine on exact rules; intelligent systems adapt to messy real-world patterns.'
  },
  'gh-comp-ss3-web-design': {
    mode: 'web-editors-media',
    focus: 'editors',
    title: 'Web Code Editor Comparison Lab',
    subtitle: 'Compare plain text editors (Notepad), Atom and VS Code features alongside live HTML.',
    note: 'Modern editors add syntax highlighting, autocomplete and Emmet/live preview to speed up coding.'
  },
  'gh-comp-ss3-web-multimedia': {
    mode: 'web-editors-media',
    focus: 'multimedia',
    title: 'Web Multimedia & Embed Optimizer',
    subtitle: 'Configure accessible image alt text, responsive audio/video tags and page weight.',
    note: 'Compressed images, captions and semantic tags keep multimedia fast on mobile connections.'
  },
  'gh-comp-ss3-ecommerce-site': {
    mode: 'ecommerce',
    focus: 'checkout',
    title: 'Full E-Commerce Cart & Secure Checkout Lab',
    subtitle: 'Manage catalogue items, user session, HTTPS encryption and Mobile Money checkout.',
    note: 'Full storefronts pair inventory tracking with TLS encryption and verified payment gateways.'
  },
  'gh-comp-ss3-cyber-goals': {
    mode: 'cyber-security',
    focus: 'cia-aaa',
    title: 'CIA Triad & AAA Security Explorer',
    subtitle: 'Trigger cyber incidents and see Confidentiality, Integrity, Availability and AAA controls respond.',
    note: 'CIA protects data; Authentication, Authorization and Auditing prove who did what.'
  },
  'gh-comp-ss3-cyber-protection': {
    mode: 'cyber-security',
    focus: 'practices',
    title: 'Personal Cyber Hygiene Simulator',
    subtitle: 'Enable 2FA, HTTPS, password manager, VPN and OS updates to test defence strength.',
    note: 'Multi-factor authentication stops most stolen-password logins immediately.'
  },
  'gh-comp-ss3-phishing': {
    mode: 'phishing',
    title: 'Phishing & Social Engineering Inspector',
    subtitle: 'Inspect sender domain, link destination and urgency clues before choosing an action.',
    note: 'Check the true domain and verify through an official channel before entering credentials.'
  }
};

function familyOf(mode: GhanaShsComputingMode): GhanaShsComputingFamily {
  if (
    mode === 'bits-ascii' ||
    mode === 'cache-memory' ||
    mode === 'cpu-buses' ||
    mode === 'hardware-roles' ||
    mode === 'software-os' ||
    mode === 'main-memory' ||
    mode === 'mass-storage'
  ) {
    return 'arch';
  }
  if (
    mode === 'logic-gates' ||
    mode === 'boolean-simplify' ||
    mode === 'binary-add-sub' ||
    mode === 'shift-rotate' ||
    mode === 'barcodes-qr' ||
    mode === 'data-structures' ||
    mode === 'algorithms-flow' ||
    mode === 'python-calc'
  ) {
    return 'logic';
  }
  if (
    mode === 'networks-scope' ||
    mode === 'topologies' ||
    mode === 'media-config' ||
    mode === 'databases' ||
    mode === 'cyber-security' ||
    mode === 'phishing'
  ) {
    return 'network';
  }
  return 'webai';
}

export function getGhanaShsComputingSpec(missionId: string): GhanaShsComputingSpec | null {
  const entry = SPECS[missionId];
  if (!entry) return null;
  return { ...entry, family: familyOf(entry.mode) };
}

export const ALL_GHANA_SHS_COMPUTING_LAB_IDS = Object.keys(SPECS);
