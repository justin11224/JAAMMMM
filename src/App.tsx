import { useState, useEffect } from 'react';
import { User, AlumniEvent, Announcement, Job, Chapter, Milestone, Message, Notification } from './types';
import { initDatabase, setLocalStorageData } from './mockData';
import Auth from './components/Auth';
import AdminPanel from './components/AdminPanel';
import MobilePortal from './components/MobilePortal';
import DeviceSimulator from './components/DeviceSimulator';
import { ShieldAlert, Smartphone, Monitor } from 'lucide-react';

export default function App() {
  // Initialize mock database state
  const db = initDatabase();

  const [users, setUsers] = useState<User[]>(db.users);
  const [events, setEvents] = useState<AlumniEvent[]>(db.events);
  const [announcements, setAnnouncements] = useState<Announcement[]>(db.announcements);
  const [jobs, setJobs] = useState<Job[]>(db.jobs);
  const [chapters, setChapters] = useState<Chapter[]>(db.chapters);
  const [milestones, setMilestones] = useState<Milestone[]>(db.milestones);
  const [messages, setMessages] = useState<Message[]>(db.messages);
  const [notifications, setNotifications] = useState<Notification[]>(db.notifications);

  // Persistence triggers when states change
  useEffect(() => { setLocalStorageData('al_users', users); }, [users]);
  useEffect(() => { setLocalStorageData('al_events', events); }, [events]);
  useEffect(() => { setLocalStorageData('al_announcements', announcements); }, [announcements]);
  useEffect(() => { setLocalStorageData('al_jobs', jobs); }, [jobs]);
  useEffect(() => { setLocalStorageData('al_chapters', chapters); }, [chapters]);
  useEffect(() => { setLocalStorageData('al_milestones', milestones); }, [milestones]);
  useEffect(() => { setLocalStorageData('al_messages', messages); }, [messages]);
  useEffect(() => { setLocalStorageData('al_notifications', notifications); }, [notifications]);

  // Auth States
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    // Check if user is already saved in session storage
    const saved = sessionStorage.getItem('al_current_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return null; }
    }
    return null;
  });

  // Track simulated device mode
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>(() => {
    return window.innerWidth >= 1024 ? 'desktop' : 'mobile';
  });

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    sessionStorage.setItem('al_current_user', JSON.stringify(user));
  };

  const handleRegister = (newUser: User) => {
    const updated = [...users, newUser];
    setUsers(updated);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    sessionStorage.removeItem('al_current_user');
  };

  const isRoleAdminType = (role: string) => {
    return ['admin', 'registrar', 'staff', 'moderator'].includes(role);
  };

  return (
    <DeviceSimulator deviceMode={deviceMode} onChangeMode={setDeviceMode}>
      {currentUser === null ? (
        /* Login / Register Gate */
        <div className={`w-full h-full bg-slate-50 flex items-center justify-center ${deviceMode === 'desktop' ? 'p-8' : 'p-0'}`}>
          <Auth
            users={users}
            onLogin={handleLogin}
            onRegister={handleRegister}
            isMobile={deviceMode === 'mobile'}
          />
        </div>
      ) : (
        /* Authenticated Platforms */
        <div className="w-full h-full">
          {deviceMode === 'desktop' ? (
            /* DESKTOP SCREEN EXCLUSIONS (ADMIN-ONLY) */
            !isRoleAdminType(currentUser.role) ? (
              <div className="flex flex-col items-center justify-center h-full bg-gray-50 p-8 text-center max-w-lg mx-auto">
                <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mb-5 border border-rose-100 shadow-sm animate-pulse">
                  <ShieldAlert className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 tracking-tight">Desktop View Reserved for Administration</h3>
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                  Hi <strong className="text-gray-800">{currentUser.name}</strong>, your account role (<span className="font-mono text-indigo-600 bg-indigo-50 px-1 rounded">alumni</span>) is optimized for the mobile alumni application feed.
                </p>
                <div className="mt-6 space-y-3 w-full">
                  <button
                    onClick={() => setDeviceMode('mobile')}
                    className="w-full py-2.5 bg-indigo-600 text-white font-semibold text-xs rounded-xl shadow hover:bg-indigo-700 transition-all flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>Launch Mobile Alumni Simulator</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full py-2 bg-white text-gray-700 border border-gray-200 font-semibold text-xs rounded-xl hover:bg-gray-50 transition-all cursor-pointer"
                  >
                    Log out of account
                  </button>
                </div>
              </div>
            ) : (
              /* Render Full Admin Dashboard Panel */
              <AdminPanel
                currentUser={currentUser}
                users={users}
                events={events}
                announcements={announcements}
                jobs={jobs}
                chapters={chapters}
                milestones={milestones}
                onUpdateUsers={setUsers}
                onUpdateEvents={setEvents}
                onUpdateAnnouncements={setAnnouncements}
                onUpdateJobs={setJobs}
                onUpdateChapters={setChapters}
                onUpdateMilestones={setMilestones}
                onLogout={handleLogout}
              />
            )
          ) : (
            /* MOBILE SCREEN EXCLUSIONS (ALUMNI-ONLY) */
            isRoleAdminType(currentUser.role) ? (
              <div className="flex flex-col items-center justify-center h-full bg-gray-50 p-6 text-center">
                <div className="w-14 h-14 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center mb-4 border border-amber-100 shadow-sm">
                  <ShieldAlert className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-bold text-gray-900 tracking-tight">Mobile Optimized for Alumni Portals</h3>
                <p className="text-xs text-gray-500 mt-2 leading-relaxed px-4">
                  Administrators, Registrars, Staff, and Moderators are redirected to the Desktop Console view for dashboard metrics.
                </p>
                <div className="mt-5 space-y-2.5 w-full px-4">
                  <button
                    onClick={() => setDeviceMode('desktop')}
                    className="w-full py-2 bg-indigo-600 text-white font-semibold text-xs rounded-xl shadow hover:bg-indigo-700 transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Monitor className="w-4 h-4" />
                    <span>Open Desktop Console</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full py-2 bg-white text-gray-700 border border-gray-200 font-semibold text-xs rounded-xl hover:bg-gray-50 transition-all cursor-pointer"
                  >
                    Log out
                  </button>
                </div>
              </div>
            ) : (
              /* Render Full Mobile Alumni Workspace */
              <MobilePortal
                currentUser={currentUser}
                users={users}
                events={events}
                announcements={announcements}
                jobs={jobs}
                chapters={chapters}
                milestones={milestones}
                messages={messages}
                notifications={notifications}
                onUpdateUsers={setUsers}
                onUpdateEvents={setEvents}
                onUpdateMessages={setMessages}
                onUpdateNotifications={setNotifications}
                onLogout={handleLogout}
              />
            )
          )}
        </div>
      )}
    </DeviceSimulator>
  );
}
