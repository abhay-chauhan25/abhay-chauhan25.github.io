import type { ImageMetadata } from 'astro';

import omnisDashboard from '../assets/omnis/dashboard.png';
import omnisChat from '../assets/omnis/chat.png';
import omnisConnections from '../assets/omnis/connections.png';
import omnisNotch from '../assets/omnis/notch-voice.png';

import voyPlane from '../assets/voyager/plane.jpg';
import voyTrip from '../assets/voyager/trip.jpg';
import voyCompass from '../assets/voyager/compass.jpg';
import voyGroup from '../assets/voyager/group-drift.jpg';
import voyDrift from '../assets/voyager/drift-card.jpg';
import voyNight from '../assets/voyager/hero-night.jpg';
import voyPoster from '../assets/voyager/demo-poster.jpg';

import socIncident from '../assets/cloudsoc/incident.png';
import socRisk from '../assets/cloudsoc/finding-risk.png';
import socRules from '../assets/cloudsoc/rules.png';
import socDashboard from '../assets/cloudsoc/dashboard.png';

import fusBars from '../assets/fusion/step6_summary_bars.png';
import fusHeat from '../assets/fusion/step3_coverage_heatmap.png';
import fusDefault from '../assets/fusion/rerun-default.png';
import fusFix from '../assets/fusion/rerun-fix.png';
import fusLock from '../assets/fusion/gps_stress_lock_in_error.png';
import fusOffset from '../assets/fusion/gps-offset-plot.jpg';
import fusOutage from '../assets/fusion/gps_outage_error_growth.png';
import fusDash from '../assets/fusion/rerun-dashboard.jpg';

import rifRobot from '../assets/rif/with-robot.jpg';
import rifDesk from '../assets/rif/at-the-gui.png';
import rifSim from '../assets/rif/gui-simulation.png';
import rifTray from '../assets/rif/gui-tray.png';
import rifDev from '../assets/rif/gui-developer.png';
import rifSketch from '../assets/rif/sketch.png';
import rifGripper from '../assets/rif/gripper-test.png';

import cookLogo from '../assets/cookbook/logo.png';
import cookEditor from '../assets/cookbook/editor-ingredients.png';

import glassesBoard from '../assets/glasses/fcc-main-board.jpg';

import hubPacket from '../assets/hub/packet-layout.png';
import hubFlow from '../assets/hub/protocol-flow.png';

export interface Figure {
  src: ImageMetadata;
  alt: string;
  caption?: string;
  /** phone-shaped or small image that should not be stretched wide */
  narrow?: boolean;
  /** light-background plot that needs a paper mount on dark grounds */
  plot?: boolean;
}

export interface Section {
  heading: string;
  body?: string[];
  items?: { title: string; text: string }[];
  figures?: Figure[];
  /** two images of the same view, shown as a draggable before and after */
  compare?: { before: Figure; after: Figure; caption: string };
}

export interface Project {
  slug: string;
  title: string;
  kind: 'Project' | 'Research' | 'Internship';
  /** one line for the index */
  short: string;
  /** headline on the case study page, two lines at most */
  headline: string;
  summary: string;
  period: string;
  role: string;
  status: string;
  stack: string[];
  links: { label: string; href: string }[];
  readout: { value: string; label: string }[];
  cover: Figure;
  /** landscape image used on index pages */
  card: Figure;
  video?: { src: string; poster: ImageMetadata; caption: string };
  /** short silent clip that plays in place of the index image */
  loop?: string;
  sections: Section[];
  notes?: string[];
  featured: boolean;
}


export const projects: Project[] = [
  {
    slug: 'omnis',
    title: 'OMNIS',
    kind: 'Project',
    short: 'macOS assistant',
    headline: 'An assistant that can only ask',
    summary:
      'OMNIS is a native macOS assistant that lets Claude work with your calendar, reminders, mail, notes and apps under one rule: a model can only ask. Every change waits for your click.',
    period: 'Nov to Dec 2026',
    role: 'Solo',
    status: 'Working, in daily use. Public source, built from source.',
    stack: ['Swift 6', 'SwiftUI', 'AppKit', 'EventKit', 'Python', 'Ollama', 'Claude Code CLI', 'MCP'],
    links: [{ label: 'Source on GitHub', href: 'https://github.com/abhay-chauhan25/omnis-ai' }],
    readout: [
      { value: '24,642', label: 'lines of Swift' },
      { value: '445', label: 'Swift tests' },
      { value: '130', label: 'Python tests' },
      { value: '6', label: 'local models benchmarked' },
    ],
    cover: {
      src: omnisDashboard,
      alt: 'The OMNIS dashboard: today’s calendar, a to-do list, a particle sphere above the prompt box, Claude usage meters and a panel listing what leaves the Mac.',
      caption: 'The dashboard, rendered from sample data.',
    },
    card: { src: omnisDashboard, alt: 'The OMNIS dashboard.' },
    sections: [
      {
        heading: 'What it does',
        body: [
          'OMNIS has three surfaces: a chat window on Control-Space, a full dashboard, and a panel drawn around the MacBook notch. It opens apps and projects by name with no model involved. For questions it uses Claude through the Claude Code sign-in you already have, or a local model through Ollama when you are offline.',
          'It reads and writes Calendar and Reminders, reads Mail, and works with Notes, Contacts, Photos, browsers, Spotify, GitHub and one folder you pick. Your own Shortcuts and local MCP tool servers can be added as tools from a Connections page.',
        ],
        figures: [
          {
            src: omnisChat,
            alt: 'The OMNIS chat view with a saved-chats sidebar, an answer containing a Swift code block, and a confirmed reminder card.',
            caption: 'Chat, with the model, effort and latency under each answer.',
          },
        ],
      },
      {
        heading: 'The hard parts',
        items: [
          {
            title: 'The rule is structural',
            text: 'Claude Code is started with web search as its only built-in tool. Every other tool call comes back to the app as a permission request. The tool server Claude talks to does nothing by itself: Swift performs the read or draws a preview card, and returns the result.',
          },
          {
            title: 'Reading outside text removes abilities',
            text: 'Once a tool returns someone else’s words (an email, a web page, a note), that chat can no longer send, delete, open apps or set up projects. Outside text is fenced so it cannot fake the end of its own block, and approval cards escape invisible Unicode so nothing hides in what you approve.',
          },
          {
            title: 'The local model was chosen by measurement',
            text: 'I benchmarked six local models on speed, search decisions, images and 26 graded current-events questions. gemma4:12b answered 23 of 26 correctly at baseline and uses 7.7 GB, so it runs beside everything else on a 24 GB Mac.',
          },
          {
            title: 'Energy per answer, without sudo',
            text: 'OMNIS reads the chip’s energy counters before and after a local answer and subtracts idle power. A short local answer costs 4 to 40 joules; a long one about 240.',
          },
        ],
        figures: [
          {
            src: omnisConnections,
            alt: 'The Connections page listing shortcuts tagged “Asks first” or “Runs at once”, built-in services, and an MCP tool server with read-only toggles.',
            caption: 'Connections: each shortcut and tool server states whether it asks first.',
          },
        ],
      },
      {
        heading: 'What is proven and what is not',
        body: [
          'Everything built up to late November has been used day to day and works. Some later pieces are built and tested in code but not yet exercised against the real thing: sending through Messages, the notch panel on a physical notch, the two-stage “Hey OMNIS” wake word with a live microphone, and third-party MCP servers beyond a stand-in. The screenshots here are rendered from sample data, not my own calendar and mail.',
        ],
        figures: [
          {
            src: omnisNotch,
            alt: 'A wide strip showing the OMNIS notch panel in voice mode with a particle sphere and a Hide button.',
            caption: 'The notch panel in voice mode, rendered from sample data.',
          },
        ],
      },
    ],
    featured: true,
  },
  {
    slug: 'voyagerai',
    title: 'VoyagerAI',
    kind: 'Project',
    short: 'travel planner',
    headline: 'Trips built from places you save',
    summary:
      'VoyagerAI learns your taste from a dozen swipes, deals you real places to save, and turns a city’s saves into a day-by-day plan on a map. Friends can join a trip and plan it with you live.',
    period: 'Nov 2026',
    role: 'Solo',
    status: 'Working prototype that runs locally. Not deployed. Public source, CI passing.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'PostgreSQL', 'Gemini', 'Mapbox', 'Three.js', 'Playwright'],
    links: [{ label: 'Source on GitHub', href: 'https://github.com/abhay-chauhan25/VoyagerAI' }],
    readout: [
      { value: '164', label: 'database assertions' },
      { value: '206', label: 'unit tests' },
      { value: '60', label: 'end-to-end tests' },
      { value: '34k', label: 'real cities to ground AI' },
    ],
    cover: {
      src: voyPlane,
      alt: 'The VoyagerAI home screen: a 3D airliner above clouds with markers on each section of the plane, and cards for Trips, Huddle, Travel DNA, Drift, Atlas and Field Notes.',
      caption: 'Navigation is a 3D airliner built in code. Each part of the plane opens a section.',
    },
    card: { src: voyPlane, alt: 'The VoyagerAI home screen with a 3D airliner.' },
    loop: '/media/voyager-plane.mp4',
    video: {
      src: '/media/voyager-demo.mp4',
      poster: voyPoster,
      caption: 'A 34-second narrated tour, recorded from the running app with demo accounts.',
    },
    sections: [
      {
        heading: 'What it does',
        body: [
          'You build a taste profile by swiping twelve photo scenes. Drift then deals cards of destinations and real places; you save the ones you like. Compose takes a city’s saved places, groups nearby ones into days, orders each day around opening hours and travel time, and shows the plan as a timeline beside a map.',
          'You can ask the helper, Compass, to change a trip in plain words (“make day 2 slower”). It proposes changes and you accept or reject each one. It never edits the plan by itself.',
        ],
        figures: [
          {
            src: voyTrip,
            alt: 'A three-day Lisbon trip: day chips, pace and budget meters, timed stops, and colour-coded pins and routes on a map.',
            caption: 'A composed trip. Travel times here are straight-line estimates because the recording ran without a routing token.',
          },
          {
            src: voyCompass,
            alt: 'A Compass proposal titled “Make day 1 slower” with a checkbox per change, votes, and Accept all and Reject all buttons.',
            caption: 'Compass proposes; you decide, one change at a time.',
          },
        ],
      },
      {
        heading: 'The hard parts',
        items: [
          {
            title: 'An itinerary engine with no model in it',
            text: 'Days are clustered from farthest-apart seeds, and the places with the most to lose from a bad assignment choose first. Each day of up to seven stops is ordered by trying every permutation against travel time plus penalties for arriving when a place is closed. Longer days use nearest-neighbour and 2-opt.',
          },
          {
            title: 'The AI cannot invent a place',
            text: 'Every city Gemini suggests must match a real city in the same country in a table of about 34,000 GeoNames cities, or it is dropped. Text from outside sources is stripped, length-capped and wrapped so the model treats it as data.',
          },
          {
            title: 'Live editing that cannot lose an update',
            text: 'Any change to a trip bumps a revision number in Postgres. Saving a rearranged plan takes a row lock and is refused if it was based on an older revision. One trigger touches the trip row on every change, so a single realtime event refreshes every member.',
          },
          {
            title: 'A 3D plane that fails soft',
            text: 'The fuselage is a mathematical function and the wings are built over aerofoil ribs, so no model files are downloaded. The 3D code loads only on devices that can run it, drops to lighter settings below 40 frames per second, and hands over to a drawn cutaway below 18.',
          },
        ],
        figures: [
          {
            src: voyGroup,
            alt: 'Group Drift: a swipe card next to a list of matches showing why each place matched, with vote and Add to trip buttons.',
            caption: 'Group Drift: friends swipe the same deck and see where they match.',
          },
          {
            src: voyDrift,
            alt: 'A Drift card for Ascensor da Glória with a photo, credits, and Not for me, More like this and Love it buttons.',
            caption: 'A Drift card. Place photos come from Wikimedia Commons and are credited in the app.',
          },
        ],
      },
      {
        heading: 'How it was built',
        body: [
          'Seven stages over two weeks, one commit per stage: foundation, taste profile and atlas, Drift and Compass, trips, group planning, the 3D plane, and field notes. Access control lives in Postgres row-level security, checked by 164 pgTAP assertions, and the app never uses a service-role key. End-to-end tests run on desktop and phone profiles with an accessibility check on every main screen.',
        ],
        figures: [
          {
            src: voyNight,
            alt: 'The VoyagerAI landing page in its night theme: a 3D airliner with lit windows against a dusk sky.',
            caption: 'The landing page at night.',
          },
        ],
      },
    ],
    notes: [
      'It has never been deployed, so there are no real users. Place data is uneven outside large cities, and clashing edits are refused instead of merged.',
    ],
    featured: true,
  },
  {
    slug: 'cloudsoc-ai',
    title: 'CloudSOC AI',
    kind: 'Project',
    short: 'AWS detection',
    headline: 'Rules detect, the model explains',
    summary:
      'CloudSOC AI turns AWS CloudTrail logs and account configuration into ranked incidents you can audit line by line. A language model may write the summary of an incident, but it has no say in severity, risk or status.',
    period: 'Oct to Nov 2026',
    role: 'Solo',
    status: 'Working prototype that runs locally on synthetic data. Public source, CI passing.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'scikit-learn', 'React', 'TypeScript', 'Docker', 'Terraform', 'AWS'],
    links: [{ label: 'Source on GitHub', href: 'https://github.com/abhay-chauhan25/CloudSocAI' }],
    readout: [
      { value: '8', label: 'detection rules' },
      { value: '9', label: 'posture checks' },
      { value: '465', label: 'backend tests' },
      { value: '5.3%', label: 'anomaly false positives' },
    ],
    cover: {
      src: socIncident,
      alt: 'An incident page titled “Possible IAM persistence” with a risk breakdown adding to 100, an advisory AI analysis panel, three findings, a MITRE ATT&CK table and an event timeline.',
      caption: 'One incident: the risk breakdown, the advisory analysis, the findings and the timeline.',
    },
    card: { src: socIncident, alt: 'A CloudSOC AI incident page.' },
    sections: [
      {
        heading: 'What it does',
        body: [
          'It reads CloudTrail activity from local files or an S3 trail bucket, plus snapshots of account configuration, and normalises both into a strict event schema in PostgreSQL. Eight detection rules and nine CIS-style posture checks produce findings. A correlation engine groups related findings by actor within an hour into incidents, each with a timeline and curated MITRE ATT&CK mappings.',
          'An Isolation Forest scores each hour of activity and can add a small, named bump to a finding’s risk. A React dashboard shows incidents, findings and rule coverage.',
        ],
        figures: [
          {
            src: socRisk,
            alt: 'A finding titled “AdministratorAccess policy attached” with a risk breakdown of 60 plus 15 plus 5 plus 10 equals 90.',
            caption: 'Every risk score is the sum of named factors. A score that does not add up is rejected.',
          },
        ],
      },
      {
        heading: 'The hard parts',
        items: [
          {
            title: 'The model cannot change a verdict',
            text: 'The analysis schema has no field for severity, risk or status. The server throws away an answer that is not valid JSON, has extra fields, cites an event that is not in the incident, or names an ATT&CK technique that was not curated for it.',
          },
          {
            title: 'An anomaly model I was honest about',
            text: 'The first threshold, at the 99th percentile, missed every attack hour, and the docs say so. At the 95th it flags 3 of 3 attack hours with a 5.3% false-positive rate on 2,000 held-out synthetic hours. The model is retrained from a fixed seed in about two seconds, so no pickled file is ever loaded.',
          },
          {
            title: 'Logs are attacker-controlled input',
            text: 'Log fields reach the model as escaped JSON inside delimiters, capped at 200 characters. Gzipped S3 objects are capped while they decompress, not after. The API key is added by the proxy and never reaches the browser, and a Fetch Metadata check blocks cross-site requests.',
          },
          {
            title: 'One paid analysis at a time',
            text: 'Analyses are cached by a hash of the evidence, limited to one per incident per minute and fifty a day, and guarded by a Postgres advisory lock so two workers cannot both call the model.',
          },
        ],
        figures: [
          {
            src: socRules,
            alt: 'The rules page: a MITRE ATT&CK tactic grid with five of fifteen highlighted, the eight detection rules, and nine posture checks with CIS references.',
            caption: 'Coverage is stated plainly: 5 of 15 ATT&CK tactics.',
          },
        ],
      },
      {
        heading: 'What is proven and what is not',
        body: [
          'Everything shown runs on 27 synthetic CloudTrail events and an intentionally insecure configuration fixture, with no real account data. The Terraform lab and the S3 collector are written and tested against stubbed AWS calls; the path against a live account has not been run yet. The analysis in the screenshot comes from the offline mock provider, and says so on screen.',
        ],
        figures: [
          {
            src: socDashboard,
            alt: 'The overview page with counts of open incidents and findings by severity and a table of the highest-risk incidents.',
            caption: 'The overview.',
          },
        ],
      },
    ],
    featured: true,
  },
  {
    slug: 'fusion-in-motion',
    title: 'Fusion in Motion',
    kind: 'Research',
    short: 'tracking research',
    headline: 'One track per object, lidar blocked',
    summary:
      'Two studies in the GT Cloud Robotics lab on a Rust sensor-fusion simulator: why a tracker splits one object into several IDs when the lidar misses scans, and when a GPS and IMU filter can be trusted after GPS drops out or boots in the wrong place.',
    period: 'Aug 2026 to present',
    role: 'Undergraduate researcher. The simulator is by Ethan M. Boos; I extended it for these studies.',
    status: 'Both studies complete. Pull request open against the lab’s repository.',
    stack: ['Rust', 'nalgebra', 'Protobuf', 'MCAP', 'Rerun', 'Python', 'matplotlib'],
    links: [
      { label: 'Pull request', href: 'https://github.com/EthanMBoos/fusion-in-motion/pull/6' },
      { label: 'My fork', href: 'https://github.com/abhay-chauhan25/fusion-in-motion' },
    ],
    readout: [
      { value: '61 → 85%', label: 'coverage, true-pose tracker' },
      { value: '2.91 → 1.23', label: 'IDs per object' },
      { value: '16,000', label: 'simulated runs, about' },
      { value: '6 → 0', label: 'silent failures of 13' },
    ],
    cover: {
      src: fusBars,
      alt: 'Four bar charts comparing the default tracker, a 2.0 second timeout and the fix: coverage, track IDs per object, identity errors and how long a removed object’s track lingers.',
      caption: 'The occlusion result on the true-pose tracker: default, a longer timeout, and the fix. 90 runs per bar.',
      plot: true,
    },
    card: { src: fusDash, alt: 'The Rerun dashboard for one simulated drive: a map of tracks above panels of error, sensor and bias plots.' },
    sections: [
      {
        heading: 'The setting',
        body: [
          'Fusion in Motion is a planar simulator for sensor fusion and target tracking, written in Rust by Ethan M. Boos for the lab. It simulates GPS, IMU, camera and lidar detections, estimates where the vehicle is with an extended Kalman filter, and tracks other objects from camera and lidar. Every run writes MCAP logs, metrics and a Rerun dashboard.',
          'It runs two trackers side by side: one uses the estimated vehicle pose, the other the true pose. Comparing them shows how much of a tracking failure comes from not knowing where you are.',
        ],
      },
      {
        heading: 'Study 1: track continuity under lidar occlusion',
        body: [
          'The accepted explanation was that a coasting track drifts out of its gate and the next detection cannot match it. The data disagreed: only 1 of 1,426 own-object lidar returns was rejected. The real cause was the one-second timeout firing after the object left the camera’s field of view. When tracks were deleted they were still good: 98 to 100% had the object inside their uncertainty region, with a median error of 8 to 9 cm.',
          'A longer timeout raises coverage but lets tracks steal each other’s detections. In all 37 hijacks where the rival track was alive, the more uncertain track won, because the usual association cost rewards uncertainty.',
        ],
        figures: [
          {
            src: fusHeat,
            alt: 'Four heatmaps of coverage against lidar miss rate and burstiness, for camera on and off and timeouts of 1.0 and 2.0 seconds. Coverage ranges from 29% to 98%.',
            caption: 'The failure map, 360 runs: coverage falls as lidar misses get more frequent and more bursty.',
            plot: true,
          },
        ],
        items: [
          {
            title: 'A bursty occlusion model',
            text: 'Real occlusion comes in bursts, so I added a two-state Markov chain to the lidar model. With correlation set to zero the output is bit-identical to before.',
          },
          {
            title: 'Likelihood-based association',
            text: 'The matching cost now charges a track for being uncertain. At the same deletion rule, identity errors fall by a factor of two to four.',
          },
          {
            title: 'Deletion on uncertainty growth',
            text: 'Tracks are deleted when their uncertainty has grown too far since their last update, not on a clock. Measuring growth instead of total uncertainty matters because the vehicle’s own pose error inflates every track’s covariance.',
          },
        ],
      },
      {
        heading: 'The result, with its limits',
        body: [
          'On the true-pose tracker with the camera off, coverage rose from 61% to 85% and track IDs per object fell from 2.91 to 1.23. On the estimated-pose tracker the same fix gives 78% to 90% with the camera on, and 61% to 77% with it off, where IDs per object fall from 2.91 to 1.72. The cost is that a removed object’s track lingers for 2.5 to 3.7 seconds. The occlusion study ran about 8,800 simulations over one drive, two slow objects and ten seeds.',
        ],
        compare: {
          before: {
            src: fusDefault,
            alt: 'A Rerun map view of the default tracker: one moving object carries the labels track-002, track-003, track-004 and track-006.',
          },
          after: {
            src: fusFix,
            alt: 'The same Rerun view with the fix: the moving object keeps a single track.',
          },
          caption: 'The same drive in Rerun. Default tracker: one moving object, four track IDs. With the fix: one. Drag to compare.',
        },
      },
      {
        heading: 'Study 2: GPS outage and a GPS that boots off',
        body: [
          'How long can the filter be trusted without GPS? After 40 seconds of GPS, the bias-aware filter stays within one metre for a median of 20.7 seconds; the basic filter lasts under five. A landmark map does more: with two extra filter states for the GPS offset, every 2 to 10 metre boot offset was caught at the first mapped landmark, 480 of 480, and the error fell to 0.1 to 0.3 metres.',
          'Stress tests found the main failure, which I called lock-in: a confident wrong estimate whose gate rejects every correction. The first settings failed silently in 6 of 13 stress cases. With recovery rules that reopen the right uncertainty when landmarks or GPS keep disagreeing, none of the 13 fail silently. The obvious guard, skipping ambiguous matches, made things worse. This study ran 7,220 simulations.',
        ],
        figures: [
          {
            src: fusLock,
            alt: 'Four plots of position error over time on a log scale. Without recovery the error stays high; with recovery it drops below one metre.',
            caption: 'Four lock-in cases: recovery off in red, on in blue.',
            plot: true,
          },
          {
            src: fusOffset,
            alt: 'A Rerun plot of the estimated GPS offset: the east offset sits near six metres, then snaps to the true four metres at about 22 seconds.',
            caption: 'In Rerun: the estimated offset snaps to the true value when recovery fires.',
          },
          {
            src: fusOutage,
            alt: 'Six plots of error growth during a 40 second GPS outage, comparing the basic and bias-aware filters.',
            caption: 'Error growth during an outage, basic against bias-aware.',
            plot: true,
          },
        ],
      },
    ],
    notes: [
      'What is mine: the occlusion and GPS fault models, the lifecycle and association changes, the offset-state filter, the metrics, 29 new tests, the sweeps and the analysis. What I built on: Ethan’s simulator, its Protobuf and MCAP pipeline, the baseline filters and the Rerun dashboards.',
      'Ethan suggested the GPS boot-offset problem and the operating-envelope framing.',
    ],
    featured: true,
  },
  {
    slug: 'sense-hub-firmware',
    title: 'Sense Hub Firmware',
    kind: 'Research',
    short: 'firmware reverse engineering',
    headline: 'The new hub speaks the old protocol',
    summary:
      'Firmware reverse engineering in the GTRI Embedded Systems VIP at Georgia Tech. I took apart the program on the Wyze Sense Hub that talks to its radio chip, recovered its full command set from the binary, and showed that the hub’s serial protocol is the older camera-era protocol with commands added.',
    period: 'Aug 2026 to present',
    role: 'Undergraduate security researcher on a five-person subteam. The protocol analysis of this program is my part.',
    status: 'In progress. Both command tables are recovered and written up for the team; checking them against live traffic is next.',
    stack: ['Ghidra 12', 'MIPS', 'Java', 'Gradle', 'BinExport', 'BinDiff'],
    links: [],
    readout: [
      { value: '890', label: 'functions in the hub binary' },
      { value: '25 + 15', label: 'receive and transmit commands recovered' },
      { value: '190', label: 'functions renamed from log strings, about' },
      { value: '9', label: 'handlers the auto-analysis missed' },
    ],
    cover: {
      src: hubPacket,
      alt: 'A diagram of one serial frame: two magic bytes, a type byte, a length byte, a command byte, a variable payload and a two-byte checksum.',
      caption: 'One frame on the serial line between the hub and its radio chip. The two magic bytes swap order with the direction.',
      plot: true,
    },
    card: {
      src: hubFlow,
      alt: 'A flow diagram of the program’s serial core: a receive thread frames packets onto a queue, a processing thread looks each command up in a dispatch table of 25 handlers, and a separate transmit thread writes to the serial port.',
      plot: true,
    },
    sections: [
      {
        heading: 'The question',
        body: [
          'The Wyze Sense Hub runs embedded Linux on one chip and keeps its sub-GHz radio on a separate TI CC1310 microcontroller. The two talk over a serial line, and a program called dongle_app handles the Linux end of it.',
          'An older Wyze system had a program with the same name, which passed traffic between a camera and a USB radio dongle. That older protocol is already described publicly and in the team’s notes from earlier semesters. If the hub still speaks it, all of that work carries over. My job was to find out.',
        ],
      },
      {
        heading: 'Reading an 890-function binary',
        body: [
          'The hub’s dongle_app is a 32-bit little-endian MIPS ELF with 890 functions after Ghidra’s auto-analysis; the older build has 736. I did not read it top to bottom. I traced one path from the entry point down to the serial subsystem, renaming functions and variables as I went so the decompiled C could be read.',
        ],
        items: [
          {
            title: 'The binary names itself',
            text: 'Almost every function calls one logging routine and passes its own source-level name as an argument. I used that to rename about 190 anonymous functions to the developers’ own names in one sweep. The source-file argument gave a map of roughly 30 modules, which showed where the serial code lives.',
          },
          {
            title: 'Threads hide their entry points',
            text: 'The function that sets up the serial link had no call site. It is passed as a pointer to a thread-creation helper, so it only ever runs as the start of a new thread. Three worker threads do the real work: receive, transmit and dispatch.',
          },
          {
            title: 'One thread is mislabelled',
            text: 'One thread gives itself a name that says it sends data. Reading the function showed it sends nothing: it is the thread that takes received packets off a queue and processes them.',
          },
        ],
        figures: [
          {
            src: hubFlow,
            alt: 'A flow diagram of the program’s serial core: a receive thread frames packets onto a queue, a processing thread looks each command up in a dispatch table of 25 handlers, and a separate transmit thread writes to the serial port.',
            caption: 'The serial core as I mapped it. Received bytes are framed, queued, then dispatched by command byte; sending runs on its own thread.',
            plot: true,
          },
        ],
      },
      {
        heading: 'The wire format',
        body: [
          'Every message uses one frame: two magic bytes that give the direction, a type byte, a length byte, a command byte, a payload that depends on the command, and a 16-bit checksum over everything before it.',
          'Almost every command is a request and reply pair, and the reply’s command byte is the request’s plus one. Depending on the type byte, the other side either answers straight away or sends a short acknowledgement first and the real reply after it.',
        ],
      },
      {
        heading: 'Finding the command tables',
        body: [
          'On the receive side, the code that handles an incoming frame reads the command byte and looks it up with a binary search over a table of 25 entries, each a command and a handler address. Nine of those handlers would not decompile. Nothing calls them directly, they are only reached through the table, so Ghidra had never defined them as functions. I created each one by hand and the developers’ names appeared.',
          'The transmit side has a matching table of 15 entries. Its keys looked nothing like command bytes, and for a while I was sure I had the entry size wrong. The comparator function settled it: the key is an internal send ID, and the real command byte is written inside each builder. I read every builder to pin the exact byte it sends instead of guessing.',
        ],
      },
      {
        heading: 'What changed, and what did not',
        body: [
          'The framing, the checksum, the acknowledgement and every request and reply pair from the older system are unchanged. Three old receive commands are gone and six are new. The new ones cover reports from the newer sensors and the keypad, and firmware updates sent to sensors. The keypad’s messages all travel inside a single command with their own inner header, which makes that command a tunnel for a second protocol.',
          'So the hub’s protocol is the old one with commands added, and the existing public description of the old protocol applies to the hub as well.',
        ],
      },
      {
        heading: 'Tooling for the team',
        items: [
          {
            title: 'A BinExport build for Ghidra 12',
            text: 'The stock exporter would not compile against our Ghidra version, and once it did it crashed on a null block while building flow graphs. I added the missing override and a null check, in Java and Gradle, so the team could export binaries and open them in BinDiff. The comparison on this page was done command by command in the decompiled code, not from a diff.',
          },
          {
            title: 'Write-ups a teammate can repeat',
            text: 'The full old-against-new comparison, the renaming method and the setup steps are on the team wiki, written so someone else can run the same process on another binary.',
          },
        ],
      },
      {
        heading: 'What is left',
        body: [
          'Two things. Capturing traffic on the hub’s serial line would confirm that dongle_app is the process talking to the radio during normal operation, and give real frames to check the checksum against. The keypad’s inner protocol is still unmapped.',
        ],
      },
    ],
    notes: [
      'This is unpublished team research. The command tables, the addresses in the binary and how the team got access to the firmware are in the team’s internal write-up and are left out here.',
    ],
    featured: true,
  },
  {
    slug: 'rif-robotics',
    title: 'RIF Robotics',
    kind: 'Internship',
    short: 'robot control interface',
    headline: 'Running a robot without the terminal',
    summary:
      'RIF Robotics builds a robot that identifies, inspects and sorts surgical instruments into trays. As an intern I built the interface technicians use to run it, so that operating the robot no longer takes command-line knowledge.',
    period: 'May to Dec 2024',
    role: 'UI Developer Intern, working with the two founders',
    status: 'Delivered. Written up as a research paper.',
    stack: ['React', 'Material UI', 'Flask', 'SocketIO', 'ROS', 'JavaScript'],
    links: [
      { label: 'Research paper', href: 'https://drive.google.com/file/d/1pnUWuuFrRqvE35YpbpjYL-VvWF44s0jY/view' },
      { label: 'Research map', href: 'https://docs.google.com/presentation/d/1HtvOPfUfVb1bTlTOEA8sMPdGkT4ELAEyEYrrfblYcdE/present' },
    ],
    readout: [
      { value: '8', label: 'months' },
      { value: '3', label: 'layers joined: React, Flask, ROS' },
      { value: '4 → 1', label: 'pages to assemble a tray' },
    ],
    cover: {
      src: rifRobot,
      alt: 'Abhay standing beside the RIF Robotics prototype: a robot arm inside an aluminium frame above a blue work surface.',
      caption: 'With the prototype robot.',
      narrow: true,
    },
    card: { src: rifSim, alt: 'The robot control interface beside a simulation of the arm.' },
    sections: [
      {
        heading: 'The problem',
        body: [
          'Hospitals reprocess thousands of surgical instruments a day and are short of the staff who do it. RIF’s robot uses computer vision to pick instruments and assemble trays. In 2024 it was driven from the command line, which the technicians who would run it do not use.',
        ],
        figures: [
          {
            src: rifGripper,
            alt: 'A close-up of the robot’s gripper, marked RIF, picking a thin metal instrument off a blue mat.',
            caption: 'Testing the arm on thin instruments.',
          },
        ],
      },
      {
        heading: 'What I built',
        body: [
          'My first design had four pages. My mentors pointed out that a technician assembling a tray follows one path, so I rebuilt tray assembly as one page with a stepper: choose a tray, watch progress, resolve errors, finish. Buttons for actions that are not valid yet are disabled, and long instrument lists are virtualised so the page stays quick.',
          'The front end is React with Material UI. It talks to a Flask server over SocketIO, and the server talks to the robot through ROS. A developer page exposes each robot process with its state, which replaced a set of terminal windows during testing.',
        ],
        figures: [
          {
            src: rifSketch,
            alt: 'A pencil sketch on graph paper of four interface pages: home, tray assembly, dashboard and developer.',
            caption: 'The first sketch: four pages.',
          },
          {
            src: rifTray,
            alt: 'The tray assembly page: a stepper down the left, progress bars, and a continue button.',
            caption: 'The stepper that replaced them.',
          },
          {
            src: rifDev,
            alt: 'The developer page: a column of robot processes, each with a launch button and a ready state.',
            caption: 'The developer page.',
          },
          {
            src: rifSim,
            alt: 'The interface beside a 3D simulation of the robot arm, both running on one screen.',
            caption: 'Driving a simulation of the arm from the interface.',
          },
        ],
      },
      {
        heading: 'What came of it',
        body: [
          'The interface was tested against a simulation of the robot and then the prototype, and my mentors judged that it met the measures of success we had set. I wrote the work up as a research paper on interface design for people without technical training.',
        ],
        figures: [
          {
            src: rifDesk,
            alt: 'Abhay at a desk operating the interface on a monitor, with the robot frame behind.',
            caption: 'Running the robot from the interface.',
            narrow: true,
          },
        ],
      },
    ],
    featured: false,
  },
  {
    slug: 'family-cookbook',
    title: 'Family Cookbook',
    kind: 'Project',
    short: 'offline-first recipe app',
    headline: 'A recipe book that works offline',
    summary:
      'A private recipe book for my family that installs on a phone like an app and looks like a leather binder. Every recipe and photo is stored on the device, so it works in a kitchen with no signal.',
    period: 'Nov 2026',
    role: 'Solo',
    status: 'Deployed and in use by my family. The code and the site are private.',
    stack: ['React', 'TypeScript', 'Vite', 'IndexedDB (Dexie)', 'Supabase', 'PostgreSQL', 'Workbox', 'Cloudflare Pages'],
    links: [],
    readout: [
      { value: '400+', label: 'tests' },
      { value: '7', label: 'SQL migrations' },
      { value: '3', label: 'layers of rate limiting' },
    ],
    cover: {
      src: cookEditor,
      alt: 'The recipe editor on a phone: a paper-textured page with a burgundy header, an ingredients group titled “For the jamuns”, and Next and Save buttons.',
      caption: 'The recipe editor on a phone, with a sample recipe.',
      narrow: true,
    },
    card: { src: cookLogo, alt: 'The cookbook’s gold monogram icon.' },
    sections: [
      {
        heading: 'What it does',
        body: [
          'Recipes hold grouped ingredients, steps with photos, the story behind the dish, and photos of the original handwritten cards. You can browse by chapter or by person, search offline, scale servings with proper fractions, tick off ingredients while cooking, keep the screen awake, and print a recipe card.',
          'Anyone can create an account, but nothing is visible until that account enters the family code and claims which family member it is.',
        ],
        figures: [
          { src: cookLogo, alt: 'The cookbook’s icon: a gold monogram C in an ornate frame on dark brown leather.', caption: 'The app icon.', narrow: true },
        ],
      },
      {
        heading: 'The hard parts',
        items: [
          {
            title: 'Writes go to the device first',
            text: 'Every screen reads a local IndexedDB copy. A change is written locally and queued in the same transaction, then pushed in dependency order: a recipe waits for its photos and its chapter. Network errors retry, refusals surface in Settings with Retry and Discard.',
          },
          {
            title: 'A family code that resists guessing',
            text: 'The code is stored as a bcrypt hash and guarded by three limits: 5 tries per login in 15 minutes, 10 per IP address per hour, and 20 for the whole family per hour.',
          },
          {
            title: 'Names that cannot be spoofed',
            text: 'Member names are normalised, stripped of zero-width characters and folded across look-alike letters, so “Mama” with a Cyrillic a collides with the real one.',
          },
          {
            title: 'Privacy by default',
            text: 'Row-level security on every table, a private photo bucket, no analytics, and a wipe of the on-device copy when you sign out or lose access.',
          },
        ],
      },
    ],
    notes: [
      'Because it holds my family’s recipes and names, I am not linking the site or the repository. I am happy to walk through the code.',
    ],
    featured: false,
  },
  {
    slug: 'smart-glasses',
    title: 'Smart Glasses',
    kind: 'Project',
    short: 'reverse engineering, in progress',
    headline: 'Camera glasses without the vendor app',
    summary:
      'An in-progress effort to control a pair of E09 camera glasses from a Mac with my own code. So far: an audit of the public research, a safety scheme for commands, and a read-only Bluetooth explorer.',
    period: 'Nov 2026, ongoing',
    role: 'Solo',
    status: 'In progress. No command has been sent to the device yet.',
    stack: ['Swift', 'CoreBluetooth', 'BLE'],
    links: [{ label: 'Notes on GitHub', href: 'https://github.com/abhay-chauhan25/smart-glasses-reverse-engineering' }],
    readout: [
      { value: '4', label: 'command risk tiers' },
      { value: '61', label: 'known command values audited' },
      { value: '0', label: 'writes to the device' },
    ],
    cover: {
      src: glassesBoard,
      alt: 'A close-up of the glasses’ main circuit board on blue cloth: two square chips, a ribbon connector and antenna points marked with arrows.',
      caption: 'The main board, cropped from the manufacturer’s public FCC filing (FCC ID 2BF3Z-E09).',
    },
    card: { src: glassesBoard, alt: 'The glasses’ main circuit board.' },
    sections: [
      {
        heading: 'Where it stands',
        body: [
          'I started by checking other people’s published work on these glasses claim by claim, without running any of it. That turned up three things worth knowing. One upstream test tool says in its README that it is safe, but its code connects to the first matching device nearby and runs every test, including ones that write settings. The upstream names for the two photo commands are swapped. And my unit reports a hardware code and firmware version newer than any published, so every finding has to be rechecked on it.',
          'From the audit I sorted every known command into four tiers, from read-only to destructive, and wrote a small Swift tool that scans for the glasses and lists their Bluetooth services without writing anything. The next step is the first read-only session.',
        ],
      },
    ],
    notes: [
      'Most of the protocol knowledge here is other researchers’ work, credited in the repository. My part so far is the audit, the method and the tool.',
    ],
    featured: false,
  },
];

export const featured = projects.filter((p) => p.featured);
export const more = projects.filter((p) => !p.featured);
export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;
