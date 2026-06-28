export type UserRole = 'alumni' | 'admin' | 'registrar' | 'staff' | 'moderator';

export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description?: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  duration: string;
}

export interface User {
  id: string;
  email: string;
  password?: string;
  name: string;
  role: UserRole;
  batch: string;
  course: string;
  location: string;
  phone: string;
  headline: string;
  about: string;
  profilePic: string;
  coverPhoto: string;
  isVerified: boolean;
  experience: WorkExperience[];
  education: Education[];
  friends: string[]; // user IDs
  sentRequests: string[]; // user IDs
  receivedRequests: string[]; // user IDs
  following: string[]; // user IDs
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: number;
  isRead: boolean;
}

export interface EventComment {
  id: string;
  userId: string;
  userName: string;
  userPic: string;
  text: string;
  timestamp: number;
}

export interface AlumniEvent {
  id: string;
  title: string;
  description: string;
  image: string;
  location: string;
  date: string;
  time: string;
  likes: string[]; // user IDs who liked
  comments: EventComment[];
  isVirtual: boolean;
  isImportant: boolean;
  createdBy: string; // user ID
  rsvps: Record<string, 'going' | 'maybe' | 'not_going'>; // userId -> RSVP status
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  isImportant: boolean;
  date: string;
  createdBy: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'friend_request' | 'friend_accepted' | 'event' | 'announcement' | 'system';
  title: string;
  message: string;
  timestamp: number;
  isRead: boolean;
  metadata?: {
    senderId?: string;
    eventId?: string;
    announcementId?: string;
  };
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  description: string;
  postedBy: string;
  date: string;
}

export interface Chapter {
  id: string;
  name: string;
  location: string;
  memberCount: number;
  coordinator: string;
}

export interface Milestone {
  id: string;
  name: string;
  detail: string;
  date: string;
  category: string;
}
