import { User, AlumniEvent, Announcement, Notification, Job, Chapter, Milestone, Message } from './types';

// High-quality unsplash portraits
const AVATARS = {
  admin: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  registrar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
  staff: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
  moderator: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
  marcus: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
  clara: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
  sarah: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80",
  david: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
  bruce: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
};

// High-quality cover banners
const COVERS = {
  tech: "https://images.unsplash.com/photo-1557683316-973673baf926?w=600&auto=format&fit=crop&q=80",
  nature: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80",
  office: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&auto=format&fit=crop&q=80",
  abstract: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80",
};

export const INITIAL_USERS: User[] = [
  {
    id: "user-admin",
    email: "admin@alumni.com",
    password: "admin123",
    name: "Alex Mercer",
    role: "admin",
    batch: "2012",
    course: "Computer Science",
    location: "San Francisco, CA",
    phone: "+1 (555) 019-2834",
    headline: "Senior Software Architect & Global Administrator",
    about: "Passionate about building highly connected communities. Overseeing operations and technology initiatives for our alumni network.",
    profilePic: AVATARS.admin,
    coverPhoto: COVERS.tech,
    isVerified: true,
    experience: [
      { id: "exp-1", role: "Principal Architect", company: "Google", duration: "2018 - Present", description: "Leading core platform engineering groups." }
    ],
    education: [
      { id: "edu-1", degree: "M.S. Software Engineering", school: "State Tech University", duration: "2012 - 2014" }
    ],
    friends: ["user-marcus", "user-clara"],
    sentRequests: [],
    receivedRequests: [],
    following: ["user-marcus", "user-clara", "user-bruce"]
  },
  {
    id: "user-registrar",
    email: "registrar@alumni.com",
    password: "registrar123",
    name: "Diana Prince",
    role: "registrar",
    batch: "2010",
    course: "Business Administration",
    location: "Washington, D.C.",
    phone: "+1 (555) 014-9988",
    headline: "University Registrar & Alumni Records Director",
    about: "Dedicated to verifying academic credentials and facilitating career milestones tracking for over 20,000 alumni globally.",
    profilePic: AVATARS.registrar,
    coverPhoto: COVERS.office,
    isVerified: true,
    experience: [
      { id: "exp-r1", role: "Director of Records", company: "Alumni Association", duration: "2015 - Present" }
    ],
    education: [
      { id: "edu-r1", degree: "B.B.A Academic Records Mgmt", school: "State Tech University", duration: "2006 - 2010" }
    ],
    friends: ["user-marcus"],
    sentRequests: [],
    receivedRequests: [],
    following: []
  },
  {
    id: "user-staff",
    email: "staff@alumni.com",
    password: "staff123",
    name: "Ethan Hunt",
    role: "staff",
    batch: "2014",
    course: "Information Technology",
    location: "New York, NY",
    phone: "+1 (555) 017-1122",
    headline: "Community Coordinator & Career Services Specialist",
    about: "Helping recent graduates find opportunities, coordinating chapter events, and updating job boards to foster mutual success.",
    profilePic: AVATARS.staff,
    coverPhoto: COVERS.abstract,
    isVerified: true,
    experience: [
      { id: "exp-s1", role: "Career Advisor", company: "State University", duration: "2016 - Present" }
    ],
    education: [
      { id: "edu-s1", degree: "B.S. Information Systems", school: "State Tech University", duration: "2010 - 2014" }
    ],
    friends: ["user-clara", "user-sarah"],
    sentRequests: [],
    receivedRequests: [],
    following: []
  },
  {
    id: "user-moderator",
    email: "moderator@alumni.com",
    password: "moderator123",
    name: "Chloe Frazer",
    role: "moderator",
    batch: "2016",
    course: "Communications",
    location: "Los Angeles, CA",
    phone: "+1 (555) 012-4433",
    headline: "Public Relations Lead & Community Moderator",
    about: "Ensuring our network remains a professional, engaging, and welcoming space for all generations of graduates.",
    profilePic: AVATARS.moderator,
    coverPhoto: COVERS.nature,
    isVerified: true,
    experience: [
      { id: "exp-m1", role: "PR Coordinator", company: "Sony Interactive", duration: "2018 - Present" }
    ],
    education: [
      { id: "edu-m1", degree: "B.A. Mass Communications", school: "State Tech University", duration: "2012 - 2016" }
    ],
    friends: ["user-david"],
    sentRequests: [],
    receivedRequests: [],
    following: []
  },
  {
    id: "user-marcus",
    email: "cidricsanchez@gmail.com",
    password: "password123",
    name: "Cidric Sanchez",
    role: "alumni",
    batch: "2024",
    course: "Computer Science",
    location: "Minglanilla, Cebu",
    phone: "+63 (912) 345-6789",
    headline: "Software Engineer | Tech Enthusiast",
    about: "Proud alumnus of St. Cecilia's College Cebu. Building cross-platform modern systems.",
    profilePic: AVATARS.marcus,
    coverPhoto: COVERS.tech,
    isVerified: true,
    experience: [
      { id: "exp-m2", role: "Software Engineer II", company: "Stripe", duration: "2021 - Present", description: "Scaling core processing APIs." },
      { id: "exp-m3", role: "Junior Developer", company: "Local Startup", duration: "2020 - 2021", description: "Frontend features with React." }
    ],
    education: [
      { id: "edu-m2", degree: "B.S. Computer Science", school: "State Tech University", duration: "2016 - 2020" }
    ],
    friends: ["user-admin", "user-registrar", "user-clara"],
    sentRequests: [],
    receivedRequests: ["user-sarah"], // Incoming friend request from Sarah
    following: ["user-admin", "user-clara"]
  },
  {
    id: "user-clara",
    email: "clara@alumni.com",
    password: "alumni123",
    name: "Clara Oswald",
    role: "alumni",
    batch: "2021",
    course: "Computer Science",
    location: "Seattle, WA",
    phone: "+1 (555) 013-8822",
    headline: "Cloud Developer at Microsoft | Tea Enthusiast",
    about: "Specializing in distributed databases and cloud-native solutions. Alumni chapter volunteer for Seattle region.",
    profilePic: AVATARS.clara,
    coverPhoto: COVERS.nature,
    isVerified: true,
    experience: [
      { id: "exp-c1", role: "Software Engineer", company: "Microsoft", duration: "2021 - Present" }
    ],
    education: [
      { id: "edu-c1", degree: "B.S. Computer Science", school: "State Tech University", duration: "2017 - 2021" }
    ],
    friends: ["user-admin", "user-staff", "user-marcus", "user-david"],
    sentRequests: [],
    receivedRequests: [],
    following: ["user-marcus"]
  },
  {
    id: "user-sarah",
    email: "sarah@alumni.com",
    password: "alumni123",
    name: "Sarah Connor",
    role: "alumni",
    batch: "2019",
    course: "Electrical Engineering",
    location: "Austin, TX",
    phone: "+1 (555) 011-7766",
    headline: "Hardware System Engineer at Tesla",
    about: "Designing the physical brains of autonomous vehicles. Looking to mentor younger alumni and network with mechanical/embedded systems engineers.",
    profilePic: AVATARS.sarah,
    coverPhoto: COVERS.tech,
    isVerified: true,
    experience: [
      { id: "exp-sa1", role: "Systems Engineer", company: "Tesla", duration: "2019 - Present" }
    ],
    education: [
      { id: "edu-sa1", degree: "B.S. Electrical Engineering", school: "State Tech University", duration: "2015 - 2019" }
    ],
    friends: ["user-staff", "user-bruce"],
    sentRequests: ["user-marcus"], // Outgoing request to Marcus
    receivedRequests: [],
    following: ["user-bruce"]
  },
  {
    id: "user-david",
    email: "david@alumni.com",
    password: "alumni123",
    name: "David Tennant",
    role: "alumni",
    batch: "2018",
    course: "Business Administration",
    location: "London, UK",
    phone: "+44 7911 123456",
    headline: "Product Marketing Manager at Revolut",
    about: "Driving growth in mobile fintech. Born in Edinburgh, now living in London. Let's form a UK chapter soon!",
    profilePic: AVATARS.david,
    coverPhoto: COVERS.office,
    isVerified: true,
    experience: [
      { id: "exp-d1", role: "Marketing Manager", company: "Revolut", duration: "2020 - Present" }
    ],
    education: [
      { id: "edu-d1", degree: "B.B.A. Marketing", school: "State Tech University", duration: "2014 - 2018" }
    ],
    friends: ["user-moderator", "user-clara", "user-bruce"],
    sentRequests: [],
    receivedRequests: [],
    following: []
  },
  {
    id: "user-bruce",
    email: "bruce@alumni.com",
    password: "alumni123",
    name: "Bruce Wayne",
    role: "alumni",
    batch: "2015",
    course: "Mechanical Engineering",
    location: "Gotham, NY",
    phone: "+1 (555) 018-0000",
    headline: "Chairman & Managing Director at Wayne Enterprises",
    about: "Philanthropist. Managing advanced tech incubation labs and vehicle R&D centers. Proud alumnus of the Engineering school.",
    profilePic: AVATARS.bruce,
    coverPhoto: COVERS.abstract,
    isVerified: false, // Needs verification!
    experience: [
      { id: "exp-b1", role: "Chairman & CEO", company: "Wayne Enterprises", duration: "2015 - Present" }
    ],
    education: [
      { id: "edu-b1", degree: "B.S. Mechanical Engineering", school: "State Tech University", duration: "2011 - 2015" }
    ],
    friends: ["user-sarah", "user-david"],
    sentRequests: [],
    receivedRequests: [],
    following: []
  }
];

export const INITIAL_EVENTS: AlumniEvent[] = [
  {
    id: "event-1",
    title: "Annual Global Alumni Homecoming 2026",
    description: "Welcome back! Celebrate over three decades of engineering excellence. Our annual homecoming is packing keynote panels, free tech workshops, speed-networking corridors, food trucks, and a spectacular live performance under the campus dome.\n\nWhether you graduated 20 years ago or last semester, this is your prime hub to reconnect with professors, spark new partnerships, and celebrate our collective legacy.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80",
    location: "University Campus & Main Dome Area",
    date: "2026-10-15",
    time: "10:00 AM",
    likes: ["user-marcus", "user-clara", "user-sarah"],
    comments: [
      { id: "comm-1", userId: "user-clara", userName: "Clara Oswald", userPic: AVATARS.clara, text: "Can't wait! Booking my flights from Seattle today!", timestamp: Date.now() - 3600000 * 24 },
      { id: "comm-2", userId: "user-marcus", userName: "Marcus Vance", userPic: AVATARS.marcus, text: "Always a highlight. Ready to see the new computer labs too.", timestamp: Date.now() - 3600000 * 5 }
    ],
    isVirtual: false,
    isImportant: true,
    createdBy: "user-admin",
    rsvps: {
      "user-marcus": "going",
      "user-clara": "going",
      "user-sarah": "maybe"
    }
  },
  {
    id: "event-2",
    title: "Virtual Panel: Scaling Your First SaaS",
    description: "Are you launching a digital platform or scaling your startup product? Join this fireside conversation with top VC-backed founders from our alumni circle. They will unpack the journey from $0 to $1M ARR, tech stack selections, hiring pipelines, and avoiding critical early founder traps. Q&A session open to all virtual attendees.",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&auto=format&fit=crop&q=80",
    location: "Zoom & Live stream",
    date: "2026-07-20",
    time: "06:00 PM EST",
    likes: ["user-marcus", "user-david"],
    comments: [
      { id: "comm-3", userId: "user-david", userName: "David Tennant", userPic: AVATARS.david, text: "Excellent topic, Revolut teams will be joining this!", timestamp: Date.now() - 3600000 * 12 }
    ],
    isVirtual: true,
    isImportant: false,
    createdBy: "user-staff",
    rsvps: {
      "user-marcus": "going",
      "user-david": "going",
      "user-clara": "going"
    }
  },
  {
    id: "event-3",
    title: "SF Chapter Summer Beer & Network Mix",
    description: "An informal meetup for Bay Area alumni to unwind, share project demos, and talk careers. Hosted on the rooftop garden. The first round is sponsored by Stripe!",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&auto=format&fit=crop&q=80",
    location: "Rooftop Garden, SF center",
    date: "2026-07-12",
    time: "07:30 PM",
    likes: ["user-admin", "user-marcus"],
    comments: [],
    isVirtual: false,
    isImportant: false,
    createdBy: "user-staff",
    rsvps: {
      "user-marcus": "going",
      "user-admin": "maybe"
    }
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: "ann-1",
    title: "Alumni Directory System Security Upgrade Completed",
    content: "We have fully deployed our brand-new secure connection framework. All direct messages, personal phone contacts, and educational logs are encrypted end-to-end. Your credentials remain safe and verified by registrar records.",
    isImportant: true,
    date: "2026-06-25",
    createdBy: "user-admin"
  },
  {
    id: "ann-2",
    title: "Applications Open: Fall Startup Fund 2026",
    content: "Are you working on an early-stage venture? The Alumni Seed Foundation is offering three separate $15,000 non-equity grants to promising projects founded by current graduates or alumni. Applications require a 2-page pitch deck, brief roadmap, and academic batch identification number. Apply through your chapters by August 10.",
    isImportant: true,
    date: "2026-06-28",
    createdBy: "user-staff"
  },
  {
    id: "ann-3",
    title: "Volunteers Needed: Young Alumni Career Mentors",
    content: "We are recruiting alumni who graduated before 2022 to volunteer for our Career Mentorship Cohort. You will be matched with 2 senior students for light resume reviews and mock interviews over a 4-week period starting this September. Make a difference!",
    isImportant: false,
    date: "2026-06-22",
    createdBy: "user-moderator"
  }
];

export const INITIAL_JOBS: Job[] = [
  {
    id: "job-1",
    title: "Senior Full Stack Engineer (React/Node)",
    company: "Stripe",
    location: "San Francisco, CA (Hybrid)",
    salary: "$140,000 - $180,000",
    type: "Full-time",
    description: "Join the Stripe Billing engine team. Help us expand subscription APIs. Ideal for computer science graduates with 3+ years experience with high-load React apps.",
    postedBy: "user-marcus",
    date: "2026-06-27"
  },
  {
    id: "job-2",
    title: "Associate Product Manager (FinTech)",
    company: "Revolut",
    location: "London, UK (Remote ok)",
    salary: "£65,000 - £80,000",
    type: "Full-time",
    description: "Launch, iterate, and coordinate high-volume customer products. Ideal for recent business administration alumni.",
    postedBy: "user-david",
    date: "2026-06-28"
  },
  {
    id: "job-3",
    title: "Hardware Design Engineering Intern",
    company: "Wayne Enterprises",
    location: "Gotham, NY (On-site)",
    salary: "$45 - $60 / hour",
    type: "Contract",
    description: "Work inside Wayne Tech Lab R&D on next-generation composites and embedded sensory circuits. Extremely fast-paced. High safety focus.",
    postedBy: "user-bruce",
    date: "2026-06-25"
  }
];

export const INITIAL_CHAPTERS: Chapter[] = [
  { id: "chap-1", name: "Silicon Valley Chapter", location: "San Francisco, CA", memberCount: 1420, coordinator: "Alex Mercer" },
  { id: "chap-2", name: "Pacific Northwest Chapter", location: "Seattle, WA", memberCount: 890, coordinator: "Clara Oswald" },
  { id: "chap-3", name: "Texas Tech Chapter", location: "Austin, TX", memberCount: 650, coordinator: "Sarah Connor" },
  { id: "chap-4", name: "UK & European Corridor", location: "London, UK", memberCount: 420, coordinator: "David Tennant" }
];

export const INITIAL_MILESTONES: Milestone[] = [
  { id: "mile-1", name: "Clara Oswald Promoted to Lead Cloud Dev", detail: "Congratulations to Clara Oswald (CS '21) on her promotion to Cloud Architecture Lead at Microsoft, scaling Azure container databases.", date: "2026-06-24", category: "Career Boost" },
  { id: "mile-2", name: "Marcus Vance Founded FinPay Open-Source", detail: "Marcus Vance (CS '20) launched an SDK that streamlines global invoice settlements using Node.js.", date: "2026-06-20", category: "Entrepreneurship" },
  { id: "mile-3", name: "Sarah Connor's Autonomous Sensor Cleared", detail: "Sarah Connor (EE '19) patented a high-accuracy LiDAR micro-sensor configuration for electrical vehicle telemetry.", date: "2026-06-15", category: "Research & Patents" }
];

export const INITIAL_MESSAGES: Message[] = [
  { id: "msg-1", senderId: "user-clara", receiverId: "user-marcus", text: "Hey Marcus! Are you attending the upcoming homecoming in SF?", timestamp: Date.now() - 3600000 * 2, isRead: true },
  { id: "msg-2", senderId: "user-marcus", receiverId: "user-clara", text: "Hi Clara! Yes, planning to join! We should set up a Stripe/Microsoft alumni booth there.", timestamp: Date.now() - 3600000 * 1.8, isRead: true },
  { id: "msg-3", senderId: "user-clara", receiverId: "user-marcus", text: "That is a brilliant plan! Let me write to the Staff/Ethan about securing us a banner spot.", timestamp: Date.now() - 3600000 * 1.5, isRead: true },
  { id: "msg-4", senderId: "user-david", receiverId: "user-clara", text: "Clara, could you check if Microsoft has any openings for business analysts?", timestamp: Date.now() - 3600000 * 24, isRead: false }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: "not-1", userId: "user-marcus", type: "friend_request", title: "Friend Request Received", message: "Sarah Connor sent you a friend request.", timestamp: Date.now() - 3600000 * 3, isRead: false, metadata: { senderId: "user-sarah" } },
  { id: "not-2", userId: "user-marcus", type: "announcement", title: "Important Announcement", message: "Applications Open: Fall Startup Fund 2026", timestamp: Date.now() - 3600000 * 5, isRead: false, metadata: { announcementId: "ann-2" } },
  { id: "not-3", userId: "user-marcus", type: "friend_accepted", title: "Friend Request Accepted", message: "Diana Prince is now your friend.", timestamp: Date.now() - 3600000 * 24, isRead: true }
];

// LocalStorage persistence helpers
export function getLocalStorageData<T>(key: string, initial: T): T {
  try {
    const data = localStorage.getItem(key);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error("Error reading localStorage key: " + key, e);
  }
  return initial;
}

export function setLocalStorageData<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("Error writing localStorage key: " + key, e);
  }
}

export interface AlumniDatabase {
  users: User[];
  events: AlumniEvent[];
  announcements: Announcement[];
  jobs: Job[];
  chapters: Chapter[];
  milestones: Milestone[];
  messages: Message[];
  notifications: Notification[];
}

export function initDatabase(): AlumniDatabase {
  let users = getLocalStorageData('al_users', INITIAL_USERS);
  
  // Ensure "cidricsanchez@gmail.com" exists even if stale localStorage exists
  const hasCidric = users.some(u => u.email.toLowerCase() === 'cidricsanchez@gmail.com');
  if (!hasCidric) {
    const alumniUserIndex = users.findIndex(u => u.email.toLowerCase() === 'alumni@alumni.com');
    if (alumniUserIndex !== -1) {
      users[alumniUserIndex].email = 'cidricsanchez@gmail.com';
      users[alumniUserIndex].password = 'password123';
      users[alumniUserIndex].name = 'Cidric Sanchez';
      users[alumniUserIndex].batch = '2024';
      users[alumniUserIndex].course = 'Computer Science';
      users[alumniUserIndex].location = 'Minglanilla, Cebu';
      users[alumniUserIndex].phone = '+63 (912) 345-6789';
      users[alumniUserIndex].headline = 'Software Engineer | Tech Enthusiast';
      users[alumniUserIndex].about = "Proud alumnus of St. Cecilia's College Cebu. Building cross-platform modern systems.";
    } else {
      const initialCidric = INITIAL_USERS.find(u => u.email.toLowerCase() === 'cidricsanchez@gmail.com');
      if (initialCidric) {
        users.push(initialCidric);
      }
    }
  }

  const events = getLocalStorageData('al_events', INITIAL_EVENTS);
  const announcements = getLocalStorageData('al_announcements', INITIAL_ANNOUNCEMENTS);
  const jobs = getLocalStorageData('al_jobs', INITIAL_JOBS);
  const chapters = getLocalStorageData('al_chapters', INITIAL_CHAPTERS);
  const milestones = getLocalStorageData('al_milestones', INITIAL_MILESTONES);
  const messages = getLocalStorageData('al_messages', INITIAL_MESSAGES);
  const notifications = getLocalStorageData('al_notifications', INITIAL_NOTIFICATIONS);

  // Sync to local storage
  setLocalStorageData('al_users', users);
  setLocalStorageData('al_events', events);
  setLocalStorageData('al_announcements', announcements);
  setLocalStorageData('al_jobs', jobs);
  setLocalStorageData('al_chapters', chapters);
  setLocalStorageData('al_milestones', milestones);
  setLocalStorageData('al_messages', messages);
  setLocalStorageData('al_notifications', notifications);

  return { users, events, announcements, jobs, chapters, milestones, messages, notifications };
}
