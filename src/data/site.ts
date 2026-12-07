export const site = {
  name: 'Abhay Chauhan',
  url: 'https://abhay-chauhan25.github.io',
  description:
    'Abhay Chauhan is a computer science student at Georgia Tech who builds security tooling, robotics tracking research and AI products.',
  email: 'achauhan308@gatech.edu',
  linkedin: 'https://www.linkedin.com/in/abhay-chauhan25/',
  github: 'https://github.com/abhay-chauhan25',
  lead:
    'I build security tooling, robotics tracking research and AI products, and I measure whether they hold up. Computer science at Georgia Tech, class of 2028.',
};

export const education = {
  school: 'Georgia Institute of Technology',
  degree: 'BS Computer Science',
  dates: 'Aug 2025 to May 2028 (expected)',
  threads: 'Intelligence and Cybersecurity',
  gpa: '3.94',
  coursework: [
    'Advanced Algorithm Design',
    'Systems and Networks',
    'Computer Organization',
    'Introduction to AI',
    'Human Dimension of Cybersecurity',
  ],
};

export interface Role {
  title: string;
  org: string;
  dates: string;
  place: string;
  points: string[];
  link?: { label: string; href: string };
}

export const experience: Role[] = [
  {
    title: 'Undergraduate Security Researcher',
    org: 'GTRI Embedded Systems VIP',
    dates: 'Aug 2026 to present',
    place: 'Georgia Tech',
    points: [
      'Part of a five-person subteam reverse engineering the Wyze Sense Hub firmware. I use Ghidra for static analysis and decompilation of an 890-function MIPS ELF binary, mapping calls and control flow across the system processes.',
      'Reverse engineered and documented the proprietary serial protocol between host and dongle: packet framing, more than 20 command types, and the checksum.',
      'Built a custom BinExport extension for Ghidra in Java and Gradle, patching a null-dereference crash so the team could diff current firmware against the previous generation in BinDiff.',
    ],
    link: { label: 'Read the research', href: '/work/sense-hub-firmware/' },
  },
  {
    title: 'Undergraduate Robotics Researcher',
    org: 'GT Cloud Robotics',
    dates: 'Aug 2026 to present',
    place: 'Georgia Tech',
    points: [
      'Ran two studies on a Rust sensor-fusion simulator: why a tracker loses objects when the lidar is blocked, and how long a GPS and IMU filter can be trusted when GPS drops out or starts in the wrong place.',
      'The occlusion fix raised coverage from 61% to 85% and cut track IDs per object from 2.91 to 1.23 on the true-pose tracker with the camera off.',
    ],
    link: { label: 'Read the research', href: '/work/fusion-in-motion/' },
  },
  {
    title: 'UI Developer Intern',
    org: 'RIF Robotics',
    dates: 'May to Dec 2024',
    place: 'Atlanta, GA',
    points: [
      'Built the graphical interface technicians use to run a surgical-instrument robot, so they no longer need the command line.',
      'Connected a React front end to the robot through Flask, SocketIO and ROS, and wrote up the design process as a research paper.',
    ],
    link: { label: 'Read the case study', href: '/work/rif-robotics/' },
  },
];

export const earlier: Role[] = [
  {
    title: 'Team Lead and Founder, BEST Robotics',
    org: 'CircuitRunners Robotics',
    dates: '2022 to 2024',
    place: 'Marietta, GA',
    points: [
      'Founded the BEST Robotics team at Wheeler High School and led it to 3rd in the state championship in 2022 and 1st in 2023, advancing to the super-regional both years.',
    ],
  },
  {
    title: 'Mechanical Sub-lead, FRC',
    org: 'CircuitRunners Robotics',
    dates: '2021 to 2025',
    place: 'Marietta, GA',
    points: ['Designed and built robot mechanisms in the six-week FRC build season, and programmed in Java.'],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'Java', 'TypeScript', 'JavaScript', 'Swift', 'Rust', 'SQL', 'C', 'Go'] },
  {
    group: 'Security',
    items: [
      'Firmware reverse engineering (Ghidra)',
      'Detection engineering',
      'MITRE ATT&CK',
      'Cloud security posture',
      'Threat modeling',
      'SIEM and log analysis',
    ],
  },
  {
    group: 'Machine learning and robotics',
    items: ['Kalman filtering', 'Multi-target tracking', 'Anomaly detection', 'LLM integration', 'PyTorch', 'scikit-learn', 'Rerun', 'MuJoCo'],
  },
  {
    group: 'Web and cloud',
    items: ['React', 'Next.js', 'FastAPI', 'Django', 'Flask', 'PostgreSQL', 'Supabase', 'AWS', 'Docker', 'Terraform', 'GitHub Actions'],
  },
];

export const awards = [
  'National Merit Semifinalist, 2024',
  'AP Scholar with Distinction, 2023',
  'Outstanding Achievement in Calculus, 2024',
  'BEST Robotics state champions, 2023 (team lead)',
];
