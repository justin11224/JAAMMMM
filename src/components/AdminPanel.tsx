import React, { useState } from 'react';
import { User, AlumniEvent, Announcement, Job, Chapter, Milestone } from '../types';
import {
  Users, Calendar, Briefcase, Megaphone, MapPin, Award, BarChart3,
  CheckCircle, XCircle, AlertTriangle, Plus, Trash2, Edit3, ShieldAlert,
  Send, Map, Check, X, Building, DollarSign, Clock, HelpCircle, UserCheck
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';

interface AdminPanelProps {
  currentUser: User;
  users: User[];
  events: AlumniEvent[];
  announcements: Announcement[];
  jobs: Job[];
  chapters: Chapter[];
  milestones: Milestone[];
  onUpdateUsers: (u: User[]) => void;
  onUpdateEvents: (e: AlumniEvent[]) => void;
  onUpdateAnnouncements: (a: Announcement[]) => void;
  onUpdateJobs: (j: Job[]) => void;
  onUpdateChapters: (c: Chapter[]) => void;
  onUpdateMilestones: (m: Milestone[]) => void;
  onLogout: () => void;
}

type AdminTab = 'dashboard' | 'verification' | 'jobs' | 'events' | 'chapters' | 'milestones' | 'announcements' | 'metrics';

export default function AdminPanel({
  currentUser, users, events, announcements, jobs, chapters, milestones,
  onUpdateUsers, onUpdateEvents, onUpdateAnnouncements, onUpdateJobs, onUpdateChapters, onUpdateMilestones, onLogout
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  // Forms states
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [eventForm, setEventForm] = useState({
    title: '', description: '', location: '', date: '', time: '', image: '', isVirtual: false, isImportant: false
  });

  const [showAddAnn, setShowAddAnn] = useState(false);
  const [annForm, setAnnForm] = useState({
    title: '', content: '', isImportant: false
  });

  const [showAddJob, setShowAddJob] = useState(false);
  const [jobForm, setJobForm] = useState({
    title: '', company: '', location: '', salary: '', type: 'Full-time' as const, description: ''
  });

  const [showAddChapter, setShowAddChapter] = useState(false);
  const [chapForm, setChapForm] = useState({
    name: '', location: '', coordinator: ''
  });

  const [showAddMilestone, setShowAddMilestone] = useState(false);
  const [milestoneForm, setMilestoneForm] = useState({
    name: '', detail: '', category: 'Career Boost'
  });

  // Verification actions
  const handleVerifyUser = (userId: string, verify: boolean) => {
    const updated = users.map(u => u.id === userId ? { ...u, isVerified: verify } : u);
    onUpdateUsers(updated);
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm("Are you sure you want to delete this user from the alumni directory? This action is irreversible.")) {
      const updated = users.filter(u => u.id !== userId);
      onUpdateUsers(updated);
    }
  };

  const handleChangeUserRole = (userId: string, role: any) => {
    const updated = users.map(u => u.id === userId ? { ...u, role } : u);
    onUpdateUsers(updated);
  };

  // Job Board Management
  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    const newJob: Job = {
      id: 'job-' + Date.now(),
      title: jobForm.title,
      company: jobForm.company,
      location: jobForm.location,
      salary: jobForm.salary,
      type: jobForm.type,
      description: jobForm.description,
      postedBy: currentUser.id,
      date: new Date().toISOString().split('T')[0]
    };
    onUpdateJobs([newJob, ...jobs]);
    setJobForm({ title: '', company: '', location: '', salary: '', type: 'Full-time', description: '' });
    setShowAddJob(false);
  };

  const handleDeleteJob = (jobId: string) => {
    onUpdateJobs(jobs.filter(j => j.id !== jobId));
  };

  // Event Planning Management
  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const newEvent: AlumniEvent = {
      id: 'event-' + Date.now(),
      title: eventForm.title,
      description: eventForm.description,
      location: eventForm.location,
      date: eventForm.date,
      time: eventForm.time,
      image: eventForm.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
      likes: [],
      comments: [],
      isVirtual: eventForm.isVirtual,
      isImportant: eventForm.isImportant,
      createdBy: currentUser.id,
      rsvps: {}
    };
    onUpdateEvents([newEvent, ...events]);
    setEventForm({ title: '', description: '', location: '', date: '', time: '', image: '', isVirtual: false, isImportant: false });
    setShowAddEvent(false);
  };

  const handleDeleteEvent = (eventId: string) => {
    onUpdateEvents(events.filter(e => e.id !== eventId));
  };

  // Announcements Management
  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    const newAnn: Announcement = {
      id: 'ann-' + Date.now(),
      title: annForm.title,
      content: annForm.content,
      isImportant: annForm.isImportant,
      date: new Date().toISOString().split('T')[0],
      createdBy: currentUser.id
    };
    onUpdateAnnouncements([newAnn, ...announcements]);
    setAnnForm({ title: '', content: '', isImportant: false });
    setShowAddAnn(false);
  };

  const handleDeleteAnnouncement = (annId: string) => {
    onUpdateAnnouncements(announcements.filter(a => a.id !== annId));
  };

  // Chapters Management
  const handleCreateChapter = (e: React.FormEvent) => {
    e.preventDefault();
    const newChap: Chapter = {
      id: 'chap-' + Date.now(),
      name: chapForm.name,
      location: chapForm.location,
      memberCount: Math.floor(Math.random() * 200) + 10,
      coordinator: chapForm.coordinator || currentUser.name
    };
    onUpdateChapters([...chapters, newChap]);
    setChapForm({ name: '', location: '', coordinator: '' });
    setShowAddChapter(false);
  };

  const handleDeleteChapter = (chapId: string) => {
    onUpdateChapters(chapters.filter(c => c.id !== chapId));
  };

  // Milestones Management
  const handleCreateMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    const newMilestone: Milestone = {
      id: 'mile-' + Date.now(),
      name: milestoneForm.name,
      detail: milestoneForm.detail,
      category: milestoneForm.category,
      date: new Date().toISOString().split('T')[0]
    };
    onUpdateMilestones([newMilestone, ...milestones]);
    setMilestoneForm({ name: '', detail: '', category: 'Career Boost' });
    setShowAddMilestone(false);
  };

  const handleDeleteMilestone = (mileId: string) => {
    onUpdateMilestones(milestones.filter(m => m.id !== mileId));
  };

  // Chart Data Calculations
  // 1. Monthly registrations (Simulation)
  const registrationChartData = [
    { month: 'Jan', count: 18 },
    { month: 'Feb', count: 24 },
    { month: 'Mar', count: 32 },
    { month: 'Apr', count: 28 },
    { month: 'May', count: 45 },
    { month: 'Jun', count: users.length * 3 } // dynamic mock hook
  ];

  // 2. Course distribution
  const courseCounts: Record<string, number> = {};
  users.forEach(u => {
    courseCounts[u.course] = (courseCounts[u.course] || 0) + 1;
  });
  const courseChartData = Object.entries(courseCounts).map(([name, value]) => ({ name, value }));
  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#3b82f6', '#8b5cf6'];

  // 3. Active users vs Event rsvps (Bar Chart)
  const eventRSVPData = events.map(e => ({
    name: e.title.length > 20 ? e.title.substring(0, 18) + '...' : e.title,
    RSVPs: Object.keys(e.rsvps).length,
    Likes: e.likes.length
  }));

  const pendingUsers = users.filter(u => !u.isVerified);
  const activeMembersCount = users.filter(u => u.isVerified).length;

  return (
    <div className="flex h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col justify-between">
        <div>
          <div className="p-6 border-b border-gray-50 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-indigo-100">
              ST
            </div>
            <div>
              <h1 className="font-bold text-sm text-gray-900 tracking-tight">Admin Console</h1>
              <p className="text-[10px] text-gray-400 font-medium capitalize">{currentUser.role} Workspace</p>
            </div>
          </div>

          <nav className="p-4 space-y-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${activeTab === 'dashboard' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Dashboard Overview</span>
            </button>
            <button
              onClick={() => setActiveTab('verification')}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${activeTab === 'verification' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <div className="flex items-center space-x-3">
                <Users className="w-4 h-4" />
                <span>Verification Hub</span>
              </div>
              {pendingUsers.length > 0 && (
                <span className="bg-rose-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">{pendingUsers.length}</span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('jobs')}
              className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${activeTab === 'jobs' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Job Board</span>
            </button>
            <button
              onClick={() => setActiveTab('events')}
              className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${activeTab === 'events' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Calendar className="w-4 h-4" />
              <span>Event Planning</span>
            </button>
            <button
              onClick={() => setActiveTab('chapters')}
              className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${activeTab === 'chapters' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Map className="w-4 h-4" />
              <span>Chapters</span>
            </button>
            <button
              onClick={() => setActiveTab('milestones')}
              className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${activeTab === 'milestones' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Award className="w-4 h-4" />
              <span>Milestones</span>
            </button>
            <button
              onClick={() => setActiveTab('announcements')}
              className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${activeTab === 'announcements' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Megaphone className="w-4 h-4" />
              <span>Announcements</span>
            </button>
            <button
              onClick={() => setActiveTab('metrics')}
              className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${activeTab === 'metrics' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Growth Analytics</span>
            </button>
          </nav>
        </div>

        {/* Current user footer */}
        <div className="p-4 border-t border-gray-50 flex items-center justify-between">
          <div className="flex items-center space-x-2.5 min-w-0">
            <img src={currentUser.profilePic} className="w-9 h-9 rounded-full object-cover shadow-sm shrink-0" alt="" />
            <div className="truncate text-left">
              <div className="font-bold text-xs text-gray-900 truncate">{currentUser.name}</div>
              <div className="text-[9px] text-emerald-600 font-semibold flex items-center">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block mr-1"></span>
                Active Admin
              </div>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="p-1.5 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all shrink-0 cursor-pointer"
            title="Log Out"
          >
            <XCircle className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Workspace Frame */}
      <main className="flex-1 overflow-y-auto p-8">
        {/* Header Block */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">
              {activeTab === 'dashboard' && "System Activity Dashboard"}
              {activeTab === 'verification' && "User Verification & Moderation Hub"}
              {activeTab === 'jobs' && "Career Board Directory"}
              {activeTab === 'events' && "Event Architect & RSVP Tracking"}
              {activeTab === 'chapters' && "Geo-Chapter Coordination"}
              {activeTab === 'milestones' && "Alumni Achievements Board"}
              {activeTab === 'announcements' && "Community Broadcast Center"}
              {activeTab === 'metrics' && "Interactive Registration & Engagement Analytics"}
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Logged in as <span className="font-semibold text-gray-700">{currentUser.name}</span> • St. Cecilia's College Alumni Association Central System
            </p>
          </div>
          <div className="bg-indigo-50 text-indigo-800 text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center">
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-ping mr-2"></span>
            Real-Time System Synchronized
          </div>
        </div>

        {/* ==================================== DASHBOARD TAB ==================================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* KPI Cards Row */}
            <div className="grid grid-cols-4 gap-5">
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Total Registrants</p>
                  <h3 className="text-2xl font-extrabold text-gray-900 mt-1">{users.length}</h3>
                  <span className="text-[10px] text-emerald-600 font-semibold mt-1 inline-block">+{pendingUsers.length} pending verification</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Upcoming Events</p>
                  <h3 className="text-2xl font-extrabold text-gray-900 mt-1">{events.filter(e => new Date(e.date) >= new Date()).length}</h3>
                  <span className="text-[10px] text-indigo-600 font-semibold mt-1 inline-block">Across {chapters.length} geo chapters</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Calendar className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Active Career Openings</p>
                  <h3 className="text-2xl font-extrabold text-gray-900 mt-1">{jobs.length}</h3>
                  <span className="text-[10px] text-emerald-600 font-semibold mt-1 inline-block">Posted directly by alumni</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Briefcase className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Unverified Accounts</p>
                  <h3 className="text-2xl font-extrabold text-rose-600 mt-1">{pendingUsers.length}</h3>
                  <span className="text-[10px] text-gray-400 font-semibold mt-1 inline-block">Action required in verification hub</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center">
                  <ShieldAlert className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Quick Actions & Pending Registrations */}
            <div className="grid grid-cols-3 gap-6">
              {/* verification quick card */}
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm col-span-2 text-left">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400">Urgent Verification Queue</h4>
                  <button onClick={() => setActiveTab('verification')} className="text-xs text-indigo-600 hover:underline font-semibold cursor-pointer">
                    View All Queued ({pendingUsers.length})
                  </button>
                </div>
                {pendingUsers.length === 0 ? (
                  <div className="py-8 text-center bg-gray-50/50 rounded-xl border border-dashed border-gray-100">
                    <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                    <p className="text-xs text-gray-500 font-medium">All student registration records verified & clean!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {pendingUsers.slice(0, 3).map(user => (
                      <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100/70 rounded-xl transition-all">
                        <div className="flex items-center space-x-3">
                          <img src={user.profilePic} className="w-9 h-9 rounded-full object-cover shadow-sm" alt="" />
                          <div>
                            <div className="font-bold text-xs text-gray-900">{user.name}</div>
                            <div className="text-[10px] text-gray-500">Batch {user.batch} • {user.course}</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleVerifyUser(user.id, true)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg flex items-center space-x-1 cursor-pointer"
                          >
                            <Check className="w-3 h-3" />
                            <span>Verify</span>
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            className="bg-gray-200 hover:bg-gray-300 text-gray-700 text-[10px] font-bold px-2 py-1 rounded-lg cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* system shortcuts */}
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm text-left">
                <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-4">Quick Publishers</h4>
                <div className="space-y-2.5">
                  <button
                    onClick={() => { setActiveTab('events'); setShowAddEvent(true); }}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-sm transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Schedule New Event</span>
                  </button>
                  <button
                    onClick={() => { setActiveTab('announcements'); setShowAddAnn(true); }}
                    className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-sm transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Broadcast Announcement</span>
                  </button>
                  <button
                    onClick={() => { setActiveTab('jobs'); setShowAddJob(true); }}
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-sm transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Publish Career Opportunity</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================================== VERIFICATION TAB ==================================== */}
        {activeTab === 'verification' && (
          <div className="space-y-6 text-left">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-sm font-bold text-gray-900 mb-4">Pending Registrations Verification Queue ({pendingUsers.length})</h3>
              <p className="text-xs text-gray-500 mb-4">Before newly registered alumni gain full mobile access and messaging credentials, their details must correspond to official University Batch rosters.</p>
              {pendingUsers.length === 0 ? (
                <div className="py-12 text-center bg-gray-50 rounded-xl border border-dashed border-gray-100">
                  <UserCheck className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                  <p className="text-sm font-bold text-gray-900">Queue is Clear</p>
                  <p className="text-xs text-gray-400 mt-1">No applications are waiting for academic verification currently.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-gray-500">
                    <thead className="text-[10px] font-bold uppercase text-gray-400 border-b border-gray-50">
                      <tr>
                        <th className="py-3 px-4">Alumni Applicant</th>
                        <th className="py-3 px-4">Academic Record</th>
                        <th className="py-3 px-4">Location & Contact</th>
                        <th className="py-3 px-4">Role Assigned</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {pendingUsers.map(user => (
                        <tr key={user.id} className="hover:bg-gray-50/50">
                          <td className="py-4 px-4 flex items-center space-x-3">
                            <img src={user.profilePic} className="w-10 h-10 rounded-full object-cover shadow-sm" alt="" />
                            <div>
                              <div className="font-bold text-gray-900">{user.name}</div>
                              <div className="text-[10px] text-gray-400 truncate max-w-[180px]">{user.headline}</div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="font-semibold text-gray-700">Batch {user.batch}</div>
                            <div className="text-[10px] text-gray-400">{user.course}</div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center text-gray-600">
                              <MapPin className="w-3 h-3 mr-1 text-gray-400" />
                              <span>{user.location}</span>
                            </div>
                            <div className="text-[10px] text-gray-400 mt-0.5">{user.phone}</div>
                          </td>
                          <td className="py-4 px-4">
                            <select
                              value={user.role}
                              onChange={(e) => handleChangeUserRole(user.id, e.target.value as any)}
                              className="bg-gray-100 border border-gray-200 text-gray-700 text-[11px] rounded-lg p-1 outline-none focus:ring-1 focus:ring-indigo-500"
                            >
                              <option value="alumni">Alumni</option>
                              <option value="moderator">Moderator</option>
                              <option value="staff">Staff</option>
                              <option value="registrar">Registrar</option>
                              <option value="admin">Admin</option>
                            </select>
                          </td>
                          <td className="py-4 px-4 text-right">
                            <div className="inline-flex space-x-2">
                              <button
                                onClick={() => handleVerifyUser(user.id, true)}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center space-x-1 cursor-pointer shadow-sm"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Verify & Approve</span>
                              </button>
                              <button
                                onClick={() => handleDeleteUser(user.id)}
                                className="bg-gray-150 hover:bg-gray-200 text-gray-700 text-[10px] font-bold px-2 py-1.5 rounded-lg cursor-pointer"
                                title="Decline Account"
                              >
                                <Trash2 className="w-3.5 h-3.5 text-gray-500" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Complete Directory List */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-sm font-bold text-gray-900 mb-4">Total Directory Records ({users.length})</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-gray-500">
                  <thead className="text-[10px] font-bold uppercase text-gray-400 border-b border-gray-50">
                    <tr>
                      <th className="py-3 px-4">Alumni Name</th>
                      <th className="py-3 px-4">Academic Year</th>
                      <th className="py-3 px-4">Security Level</th>
                      <th className="py-3 px-4">Verification Status</th>
                      <th className="py-3 px-4 text-right">Administrative Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {users.map(user => (
                      <tr key={user.id} className="hover:bg-gray-50/50">
                        <td className="py-3 px-4 flex items-center space-x-3">
                          <img src={user.profilePic} className="w-8 h-8 rounded-full object-cover shadow-sm" alt="" />
                          <div>
                            <div className="font-bold text-gray-900">{user.name}</div>
                            <div className="text-[10px] text-gray-400">{user.email}</div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-gray-700">{user.course}</div>
                          <div className="text-[10px] text-gray-400">Class of {user.batch}</div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            user.role === 'admin' ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' :
                            user.role === 'registrar' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                            user.role === 'staff' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                            user.role === 'moderator' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                            'bg-gray-100 text-gray-600'
                          }`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center space-x-1 text-[10px] font-bold ${user.isVerified ? 'text-emerald-600' : 'text-amber-500'}`}>
                            {user.isVerified ? <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> : <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />}
                            <span>{user.isVerified ? 'VERIFIED' : 'PENDING'}</span>
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex space-x-2">
                            {user.isVerified ? (
                              <button
                                onClick={() => handleVerifyUser(user.id, false)}
                                className="text-gray-500 hover:text-amber-600 hover:bg-amber-50 px-2 py-1 rounded text-[10px] font-bold transition-all cursor-pointer"
                              >
                                Revoke Approval
                              </button>
                            ) : (
                              <button
                                onClick={() => handleVerifyUser(user.id, true)}
                                className="text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 px-2 py-1 rounded text-[10px] font-bold transition-all cursor-pointer"
                              >
                                Quick Verify
                              </button>
                            )}
                            {user.id !== currentUser.id && (
                              <button
                                onClick={() => handleDeleteUser(user.id)}
                                className="text-gray-400 hover:text-rose-600 hover:bg-rose-50 p-1 rounded transition-all cursor-pointer"
                                title="Delete Registry Record"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================================== JOBS TAB ==================================== */}
        {activeTab === 'jobs' && (
          <div className="space-y-6 text-left">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Job Postings Directory</h3>
              <button
                onClick={() => setShowAddJob(!showAddJob)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center space-x-2 shadow-sm transition-all cursor-pointer"
              >
                {showAddJob ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{showAddJob ? 'Cancel Form' : 'Publish New Job'}</span>
              </button>
            </div>

            {showAddJob && (
              <form onSubmit={handleCreateJob} className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-md max-w-2xl space-y-4">
                <h4 className="font-bold text-sm text-indigo-900 border-b border-indigo-50 pb-2">Publish Career Opportunity</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Job Title</label>
                    <input
                      type="text" required placeholder="e.g. Senior Backend Engineer"
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                      value={jobForm.title} onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Company / Hiring Entity</label>
                    <input
                      type="text" required placeholder="e.g. Stripe"
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                      value={jobForm.company} onChange={(e) => setJobForm({ ...jobForm, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Location / Setup</label>
                    <input
                      type="text" required placeholder="e.g. SF, CA (Hybrid)"
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                      value={jobForm.location} onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Compensation Package</label>
                    <input
                      type="text" required placeholder="e.g. $120,000 - $150,000"
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                      value={jobForm.salary} onChange={(e) => setJobForm({ ...jobForm, salary: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Engagement Type</label>
                    <select
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                      value={jobForm.type} onChange={(e) => setJobForm({ ...jobForm, type: e.target.value as any })}
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Contract">Contract</option>
                      <option value="Remote">Remote</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Role Description & Application link details</label>
                  <textarea
                    required rows={3} placeholder="Provide details on responsibilities, skill expectations, and application links."
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                    value={jobForm.description} onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md transition-colors cursor-pointer"
                >
                  Confirm Publication
                </button>
              </form>
            )}

            <div className="grid grid-cols-2 gap-5">
              {jobs.map(job => {
                const poster = users.find(u => u.id === job.postedBy);
                return (
                  <div key={job.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                            {job.type}
                          </span>
                          <h4 className="font-extrabold text-sm text-gray-900 mt-2">{job.title}</h4>
                          <div className="flex items-center space-x-1.5 text-xs text-gray-500 mt-1">
                            <span className="font-bold text-gray-700">{job.company}</span>
                            <span>•</span>
                            <span className="flex items-center"><MapPin className="w-3 h-3 mr-0.5" />{job.location}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDeleteJob(job.id)}
                          className="p-1.5 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                          title="Delete Listing"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs text-gray-600 mt-3 line-clamp-3 bg-gray-50 p-2.5 rounded-xl border border-gray-100">{job.description}</p>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-50">
                      <div className="text-xs text-indigo-700 font-bold flex items-center">
                        <DollarSign className="w-3.5 h-3.5 shrink-0" />
                        <span>{job.salary}</span>
                      </div>
                      <div className="text-[10px] text-gray-400 font-medium">
                        Posted on {job.date} {poster && `by ${poster.name}`}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================================== EVENTS TAB ==================================== */}
        {activeTab === 'events' && (
          <div className="space-y-6 text-left">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Event Scheduling Panel</h3>
              <button
                onClick={() => setShowAddEvent(!showAddEvent)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center space-x-2 shadow-sm transition-all cursor-pointer"
              >
                {showAddEvent ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{showAddEvent ? 'Cancel Form' : 'Design New Event'}</span>
              </button>
            </div>

            {showAddEvent && (
              <form onSubmit={handleCreateEvent} className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-md max-w-2xl space-y-4">
                <h4 className="font-bold text-sm text-indigo-900 border-b border-indigo-50 pb-2">Plan Upcoming Alumni Event</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Event Title</label>
                    <input
                      type="text" required placeholder="e.g. Tech Homecoming Mixer 2026"
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                      value={eventForm.title} onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Image URL (Optional Unsplash link)</label>
                    <input
                      type="text" placeholder="e.g. https://images.unsplash.com/photo-..."
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                      value={eventForm.image} onChange={(e) => setEventForm({ ...eventForm, image: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Location / Venue</label>
                    <input
                      type="text" required placeholder="e.g. Campus Pavilion, Hall A"
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                      value={eventForm.location} onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Scheduled Date</label>
                    <input
                      type="date" required
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                      value={eventForm.date} onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Scheduled Time</label>
                    <input
                      type="text" required placeholder="e.g. 02:00 PM EST"
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                      value={eventForm.time} onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-6 bg-gray-50 p-3 rounded-xl border border-gray-200">
                  <label className="flex items-center space-x-2 text-xs font-bold text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                      checked={eventForm.isVirtual} onChange={(e) => setEventForm({ ...eventForm, isVirtual: e.target.checked })}
                    />
                    <span>Virtual Zoom/Meet Event</span>
                  </label>
                  <label className="flex items-center space-x-2 text-xs font-bold text-rose-700 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded text-rose-600 focus:ring-rose-500"
                      checked={eventForm.isImportant} onChange={(e) => setEventForm({ ...eventForm, isImportant: e.target.checked })}
                    />
                    <span>Highlight as Important</span>
                  </label>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Detailed Itinerary</label>
                  <textarea
                    required rows={4} placeholder="Describe panels, speakers, entry protocols, catering details, etc."
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                    value={eventForm.description} onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md transition-colors cursor-pointer"
                >
                  Schedule Event
                </button>
              </form>
            )}

            <div className="space-y-4">
              {events.map(ev => (
                <div key={ev.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex hover:shadow-md transition-all">
                  <img src={ev.image} className="w-44 object-cover shrink-0" alt="" />
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-2">
                          {ev.isVirtual && (
                            <span className="bg-blue-50 text-blue-700 border border-blue-100 text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                              VIRTUAL
                            </span>
                          )}
                          {ev.isImportant && (
                            <span className="bg-rose-50 text-rose-700 border border-rose-100 text-[9px] font-bold px-2 py-0.5 rounded uppercase animate-pulse">
                              IMPORTANT
                            </span>
                          )}
                          <span className="text-[10px] text-gray-400 font-bold uppercase">{ev.date} @ {ev.time}</span>
                        </div>
                        <button
                          onClick={() => handleDeleteEvent(ev.id)}
                          className="p-1 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <h4 className="font-extrabold text-sm text-gray-900 mt-2">{ev.title}</h4>
                      <p className="text-xs text-gray-500 mt-1 flex items-center"><MapPin className="w-3.5 h-3.5 mr-1" />{ev.location}</p>
                      <p className="text-xs text-gray-600 mt-2 line-clamp-2">{ev.description}</p>
                    </div>

                    <div className="flex items-center space-x-6 mt-4 pt-3 border-t border-gray-50 text-[11px] text-gray-500">
                      <div className="flex items-center"><CheckCircle className="w-4 h-4 mr-1 text-indigo-500" /> <span className="font-bold text-gray-800 mr-1">{Object.keys(ev.rsvps).length}</span> RSVP Responses</div>
                      <div className="flex items-center"><Plus className="w-4 h-4 mr-1 text-rose-400" /> <span className="font-bold text-gray-800 mr-1">{ev.likes.length}</span> Likes</div>
                      <div className="flex items-center"><Megaphone className="w-4 h-4 mr-1 text-amber-500" /> <span className="font-bold text-gray-800 mr-1">{ev.comments.length}</span> Public Comments</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================================== CHAPTERS TAB ==================================== */}
        {activeTab === 'chapters' && (
          <div className="space-y-6 text-left">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Chapters & Regional Operations</h3>
              <button
                onClick={() => setShowAddChapter(!showAddChapter)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center space-x-2 shadow-sm transition-all cursor-pointer"
              >
                {showAddChapter ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{showAddChapter ? 'Cancel Form' : 'Form Regional Chapter'}</span>
              </button>
            </div>

            {showAddChapter && (
              <form onSubmit={handleCreateChapter} className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-md max-w-md space-y-4">
                <h4 className="font-bold text-sm text-indigo-900 border-b border-indigo-50 pb-2">Form New Geo-Chapter</h4>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Chapter Name</label>
                  <input
                    type="text" required placeholder="e.g. Northeast Regional Corridor"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                    value={chapForm.name} onChange={(e) => setChapForm({ ...chapForm, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Main City / Region Hub</label>
                  <input
                    type="text" required placeholder="e.g. New York, NY"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                    value={chapForm.location} onChange={(e) => setChapForm({ ...chapForm, location: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Chapter Coordinator Name</label>
                  <input
                    type="text" placeholder="e.g. Sarah Connor (Leave empty for yourself)"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                    value={chapForm.coordinator} onChange={(e) => setChapForm({ ...chapForm, coordinator: e.target.value })}
                  />
                </div>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md transition-colors cursor-pointer"
                >
                  Confirm Chapter Charter
                </button>
              </form>
            )}

            <div className="grid grid-cols-3 gap-5">
              {chapters.map(chap => (
                <div key={chap.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                        <MapPin className="w-5 h-5 text-indigo-600" />
                      </div>
                      <button
                        onClick={() => handleDeleteChapter(chap.id)}
                        className="p-1 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h4 className="font-extrabold text-sm text-gray-900 mt-4">{chap.name}</h4>
                    <p className="text-xs text-gray-500 mt-1 flex items-center"><Building className="w-3.5 h-3.5 mr-1" />{chap.location}</p>
                    <p className="text-xs text-gray-600 mt-3 font-semibold text-left">Chapter Coordinator: <span className="font-normal text-gray-500">{chap.coordinator}</span></p>
                  </div>

                  <div className="flex items-center justify-between mt-5 pt-3 border-t border-gray-50 text-[11px] text-gray-500">
                    <span className="bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded">Verified Zone</span>
                    <span><strong className="text-gray-900">{chap.memberCount}</strong> Members active</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================================== MILESTONES TAB ==================================== */}
        {activeTab === 'milestones' && (
          <div className="space-y-6 text-left">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Career & Academic Milestones</h3>
              <button
                onClick={() => setShowAddMilestone(!showAddMilestone)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center space-x-2 shadow-sm transition-all cursor-pointer"
              >
                {showAddMilestone ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{showAddMilestone ? 'Cancel Form' : 'Publish Milestone'}</span>
              </button>
            </div>

            {showAddMilestone && (
              <form onSubmit={handleCreateMilestone} className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-md max-w-md space-y-4">
                <h4 className="font-bold text-sm text-indigo-900 border-b border-indigo-50 pb-2">Publish Career Highlight</h4>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Headline Name</label>
                  <input
                    type="text" required placeholder="e.g. Sarah Connor patented LiDar configuration"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                    value={milestoneForm.name} onChange={(e) => setMilestoneForm({ ...milestoneForm, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Highlight category</label>
                  <select
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                    value={milestoneForm.category} onChange={(e) => setMilestoneForm({ ...milestoneForm, category: e.target.value })}
                  >
                    <option value="Career Boost">Career Boost</option>
                    <option value="Entrepreneurship">Entrepreneurship</option>
                    <option value="Research & Patents">Research & Patents</option>
                    <option value="Community Champion">Community Champion</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Detailed Achievement</label>
                  <textarea
                    required rows={3} placeholder="Write a short summary congratulating the alumni member."
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                    value={milestoneForm.detail} onChange={(e) => setMilestoneForm({ ...milestoneForm, detail: e.target.value })}
                  />
                </div>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md transition-colors cursor-pointer"
                >
                  Publish Milestone Broadcast
                </button>
              </form>
            )}

            <div className="space-y-4">
              {milestones.map(mile => (
                <div key={mile.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold mt-0.5 shrink-0">
                      <Award className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="bg-amber-100 text-amber-800 text-[9px] font-bold px-2 py-0.5 rounded">
                          {mile.category}
                        </span>
                        <span className="text-[10px] text-gray-400 font-bold">{mile.date}</span>
                      </div>
                      <h4 className="font-extrabold text-sm text-gray-900 mt-2">{mile.name}</h4>
                      <p className="text-xs text-gray-600 mt-1">{mile.detail}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteMilestone(mile.id)}
                    className="p-1 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded cursor-pointer shrink-0 ml-4"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================================== ANNOUNCEMENTS TAB ==================================== */}
        {activeTab === 'announcements' && (
          <div className="space-y-6 text-left">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Community Announcements Board</h3>
              <button
                onClick={() => setShowAddAnn(!showAddAnn)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center space-x-2 shadow-sm transition-all cursor-pointer"
              >
                {showAddAnn ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{showAddAnn ? 'Cancel Form' : 'Broadcast Announcement'}</span>
              </button>
            </div>

            {showAddAnn && (
              <form onSubmit={handleCreateAnnouncement} className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-md max-w-lg space-y-4">
                <h4 className="font-bold text-sm text-indigo-900 border-b border-indigo-50 pb-2">Broadcast Official Bulletin</h4>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Announcement Title</label>
                  <input
                    type="text" required placeholder="e.g. Tech Lab R&D Grant Applications Open"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                    value={annForm.title} onChange={(e) => setAnnForm({ ...annForm, title: e.target.value })}
                  />
                </div>
                <div className="flex items-center space-x-2 bg-gray-50 p-3 rounded-xl border border-gray-200">
                  <input
                    type="checkbox" id="ann-prio"
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                    checked={annForm.isImportant} onChange={(e) => setAnnForm({ ...annForm, isImportant: e.target.checked })}
                  />
                  <label htmlFor="ann-prio" className="text-xs font-bold text-rose-700 cursor-pointer">
                    Flag as High-Priority (Displays bold red warning on mobile dashboards)
                  </label>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Announcement Body</label>
                  <textarea
                    required rows={4} placeholder="Type announcement copy here..."
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                    value={annForm.content} onChange={(e) => setAnnForm({ ...annForm, content: e.target.value })}
                  />
                </div>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md transition-colors cursor-pointer"
                >
                  Broadcast Bulletin
                </button>
              </form>
            )}

            <div className="space-y-4">
              {announcements.map(ann => (
                <div key={ann.id} className={`p-5 rounded-2xl border ${ann.isImportant ? 'bg-amber-50/50 border-amber-200' : 'bg-white border-gray-100'} shadow-sm flex items-start justify-between`}>
                  <div className="flex items-start space-x-4">
                    <div className={`w-10 h-10 rounded-xl ${ann.isImportant ? 'bg-amber-100 text-amber-700 animate-bounce' : 'bg-indigo-50 text-indigo-600'} flex items-center justify-center font-bold mt-0.5 shrink-0`}>
                      <Megaphone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        {ann.isImportant && (
                          <span className="bg-rose-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                            IMPORTANT BULLETIN
                          </span>
                        )}
                        <span className="text-[10px] text-gray-400 font-bold">{ann.date}</span>
                      </div>
                      <h4 className="font-extrabold text-sm text-gray-900 mt-2">{ann.title}</h4>
                      <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">{ann.content}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteAnnouncement(ann.id)}
                    className="p-1 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded cursor-pointer shrink-0 ml-4"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================================== ANALYTICS TAB ==================================== */}
        {activeTab === 'metrics' && (
          <div className="space-y-6 text-left">
            <div className="grid grid-cols-2 gap-6">
              {/* Registration Area Chart */}
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-400 mb-4">Class Registrant Acceleration Trend (H1 2026)</h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={registrationChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorRegistrations" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                      <XAxis dataKey="month" stroke="#9ca3af" fontSize={10} tickLine={false} />
                      <YAxis stroke="#9ca3af" fontSize={10} tickLine={false} />
                      <Tooltip contentStyle={{ background: '#ffffff', borderRadius: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />
                      <Area type="monotone" dataKey="count" name="New Graduates Registered" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRegistrations)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Course distribution Pie Chart */}
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-400 mb-2">Member Course Distribution</h4>
                <div className="flex items-center">
                  <div className="h-56 w-56 shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={courseChartData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {courseChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="text-left space-y-2 ml-4">
                    {courseChartData.map((entry, index) => (
                      <div key={entry.name} className="flex items-center space-x-2 text-xs">
                        <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                        <span className="font-bold text-gray-700 truncate max-w-[120px]">{entry.name}:</span>
                        <span className="text-gray-500 font-medium">{entry.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* RSVP vs Event Engagement Bar Chart */}
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm col-span-2">
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-400 mb-4">Event RSVP & Like Engagement Metrics</h4>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={eventRSVPData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                      <XAxis dataKey="name" stroke="#9ca3af" fontSize={10} tickLine={false} />
                      <YAxis stroke="#9ca3af" fontSize={10} tickLine={false} />
                      <Tooltip contentStyle={{ background: '#ffffff', borderRadius: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />
                      <Legend verticalAlign="top" height={36} iconType="circle" iconSize={8} />
                      <Bar dataKey="RSVPs" name="Attending RSVPs" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={24} />
                      <Bar dataKey="Likes" name="Social Likes" fill="#ec4899" radius={[4, 4, 0, 0]} barSize={24} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
