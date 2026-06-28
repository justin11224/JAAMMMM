import React, { useState, useEffect, useRef } from 'react';
import { User, AlumniEvent, Announcement, Job, Chapter, Milestone, Message, Notification } from '../types';
import {
  Home, Users, MessageSquare, Calendar, User as UserIcon, Settings,
  MapPin, Bell, Search, Check, X, ArrowRight, Share2, Award, Briefcase,
  ExternalLink, LogOut, ChevronRight, Mail, Phone, Lock, Eye, Trash2,
  FileText, HelpCircle, Heart, MessageCircle, Clock, Plus, Camera, Copy, Info,
  Send, CheckCircle, AlertTriangle
} from 'lucide-react';

interface MobilePortalProps {
  currentUser: User;
  users: User[];
  events: AlumniEvent[];
  announcements: Announcement[];
  jobs: Job[];
  chapters: Chapter[];
  milestones: Milestone[];
  messages: Message[];
  notifications: Notification[];
  onUpdateUsers: (u: User[]) => void;
  onUpdateEvents: (e: AlumniEvent[]) => void;
  onUpdateMessages: (m: Message[]) => void;
  onUpdateNotifications: (n: Notification[]) => void;
  onLogout: () => void;
}

type TabType = 'home' | 'network' | 'chat' | 'events' | 'profile' | 'settings';

export default function MobilePortal({
  currentUser, users, events, announcements, jobs, chapters, milestones, messages, notifications,
  onUpdateUsers, onUpdateEvents, onUpdateMessages, onUpdateNotifications, onLogout
}: MobilePortalProps) {
  const [activeTab, setActiveTab] = useState<TabType>('home');

  // Interactive Bottom sheets & Dialog state
  const [activeAnnouncement, setActiveAnnouncement] = useState<Announcement | null>(null);
  const [activeEventDetail, setActiveEventDetail] = useState<AlumniEvent | null>(null);
  const [activePublicProfile, setActivePublicProfile] = useState<User | null>(null);
  const [activeChatUser, setActiveChatUser] = useState<User | null>(null);

  // Notifications bell overlay
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);

  // Toast / alert state
  const [toastMessage, setToastMessage] = useState('');

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  // ----------------------------------------------------
  // MESSAGING MODULE
  // ----------------------------------------------------
  const [chatInputText, setChatInputText] = useState('');
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Filter messages relevant to active chat
  const activeChatMessages = messages.filter(
    msg =>
      (msg.senderId === currentUser.id && msg.receiverId === activeChatUser?.id) ||
      (msg.senderId === activeChatUser?.id && msg.receiverId === currentUser.id)
  ).sort((a, b) => a.timestamp - b.timestamp);

  // Auto scroll chat
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeChatMessages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInputText.trim() || !activeChatUser) return;

    const newMsg: Message = {
      id: 'msg-' + Date.now(),
      senderId: currentUser.id,
      receiverId: activeChatUser.id,
      text: chatInputText.trim(),
      timestamp: Date.now(),
      isRead: true
    };

    const updated = [...messages, newMsg];
    onUpdateMessages(updated);
    const sentText = chatInputText.trim();
    setChatInputText('');

    // Trigger simulated realistic reply from current contact after 1.5 seconds!
    setTimeout(() => {
      let replyText = "Hey there! Thanks for writing. Let's touch base about this tomorrow.";
      if (sentText.toLowerCase().includes('job') || sentText.toLowerCase().includes('opening')) {
        replyText = `Absolutely, I can refer you for the position! Send over your resume copy.`;
      } else if (sentText.toLowerCase().includes('homecoming') || sentText.toLowerCase().includes('event')) {
        replyText = "Yes! I will definitely be at homecoming. Let's sync up near the St. Cecilia's College main pavilion.";
      } else if (sentText.toLowerCase().includes('how are you') || sentText.toLowerCase().includes('hello')) {
        replyText = `Hi ${currentUser.name}! I'm doing great. Busy scaling our systems, but always happy to connect!`;
      }

      const autoReply: Message = {
        id: 'msg-' + (Date.now() + 1),
        senderId: activeChatUser.id,
        receiverId: currentUser.id,
        text: replyText,
        timestamp: Date.now(),
        isRead: false
      };
      
      onUpdateMessages([...updated, autoReply]);
      triggerToast(`New message from ${activeChatUser.name}`);

      // Add a notification as well
      const newNotif: Notification = {
        id: 'not-' + Date.now(),
        userId: currentUser.id,
        type: 'system',
        title: `Message from ${activeChatUser.name}`,
        message: replyText.substring(0, 40) + '...',
        timestamp: Date.now(),
        isRead: false
      };
      onUpdateNotifications([newNotif, ...notifications]);
    }, 1500);
  };

  // Mark active chat messages as read
  useEffect(() => {
    if (activeChatUser) {
      const updated = messages.map(msg => 
        (msg.senderId === activeChatUser.id && msg.receiverId === currentUser.id) 
          ? { ...msg, isRead: true } 
          : msg
      );
      if (JSON.stringify(updated) !== JSON.stringify(messages)) {
        onUpdateMessages(updated);
      }
    }
  }, [activeChatUser, messages]);

  // ----------------------------------------------------
  // FRIENDS & NETWORK HUB
  // ----------------------------------------------------
  const [networkTab, setNetworkTab] = useState<'connections' | 'requests' | 'following'>('connections');
  const [networkSearch, setNetworkSearch] = useState('');

  const currentFriends = users.filter(u => currentUser.friends.includes(u.id));
  const currentSentRequests = users.filter(u => currentUser.sentRequests.includes(u.id));
  const currentReceivedRequests = users.filter(u => currentUser.receivedRequests.includes(u.id));
  const currentFollowing = users.filter(u => currentUser.following.includes(u.id));

  const filteredSearchUsers = users.filter(u => 
    u.id !== currentUser.id && 
    (u.name.toLowerCase().includes(networkSearch.toLowerCase()) || 
     u.course.toLowerCase().includes(networkSearch.toLowerCase()) || 
     u.batch.includes(networkSearch))
  );

  const handleSendFriendRequest = (targetId: string) => {
    const updated = users.map(u => {
      if (u.id === currentUser.id) {
        return { ...u, sentRequests: [...u.sentRequests, targetId] };
      }
      if (u.id === targetId) {
        return { ...u, receivedRequests: [...u.receivedRequests, currentUser.id] };
      }
      return u;
    });
    onUpdateUsers(updated);
    triggerToast("Friend request dispatched successfully!");

    // Create target user notification
    const targetUser = users.find(u => u.id === targetId);
    if (targetUser) {
      const newNotif: Notification = {
        id: 'not-' + Date.now(),
        userId: targetId,
        type: 'friend_request',
        title: 'Friend Request',
        message: `${currentUser.name} sent you an alumni network request.`,
        timestamp: Date.now(),
        isRead: false,
        metadata: { senderId: currentUser.id }
      };
      onUpdateNotifications([newNotif, ...notifications]);
    }
  };

  const handleAcceptFriendRequest = (targetId: string) => {
    const updated = users.map(u => {
      if (u.id === currentUser.id) {
        return {
          ...u,
          friends: [...u.friends, targetId],
          receivedRequests: u.receivedRequests.filter(id => id !== targetId)
        };
      }
      if (u.id === targetId) {
        return {
          ...u,
          friends: [...u.friends, currentUser.id],
          sentRequests: u.sentRequests.filter(id => id !== currentUser.id)
        };
      }
      return u;
    });
    onUpdateUsers(updated);
    triggerToast("Alumni friendship confirmed!");

    // Notifications updates
    const updatedNotifs = notifications.map(not => 
      (not.userId === currentUser.id && not.metadata?.senderId === targetId) 
        ? { ...not, isRead: true } 
        : not
    );

    const targetUser = users.find(u => u.id === targetId);
    if (targetUser) {
      const acceptAlert: Notification = {
        id: 'not-acc-' + Date.now(),
        userId: targetId,
        type: 'friend_accepted',
        title: 'Friend Request Accepted',
        message: `${currentUser.name} accepted your friend request.`,
        timestamp: Date.now(),
        isRead: false
      };
      onUpdateNotifications([acceptAlert, ...updatedNotifs]);
    } else {
      onUpdateNotifications(updatedNotifs);
    }
  };

  const handleDeclineFriendRequest = (targetId: string) => {
    const updated = users.map(u => {
      if (u.id === currentUser.id) {
        return { ...u, receivedRequests: u.receivedRequests.filter(id => id !== targetId) };
      }
      if (u.id === targetId) {
        return { ...u, sentRequests: u.sentRequests.filter(id => id !== currentUser.id) };
      }
      return u;
    });
    onUpdateUsers(updated);
    triggerToast("Friend request declined.");
  };

  const handleCancelFriendRequest = (targetId: string) => {
    const updated = users.map(u => {
      if (u.id === currentUser.id) {
        return { ...u, sentRequests: u.sentRequests.filter(id => id !== targetId) };
      }
      if (u.id === targetId) {
        return { ...u, receivedRequests: u.receivedRequests.filter(id => id !== currentUser.id) };
      }
      return u;
    });
    onUpdateUsers(updated);
    triggerToast("Friend request cancelled.");
  };

  const handleFollowUser = (targetId: string, isFollowing: boolean) => {
    const updated = users.map(u => {
      if (u.id === currentUser.id) {
        const following = isFollowing 
          ? [...u.following, targetId] 
          : u.following.filter(id => id !== targetId);
        return { ...u, following };
      }
      return u;
    });
    onUpdateUsers(updated);
    triggerToast(isFollowing ? "Now following this alumnus's professional updates." : "Unfollowed updates.");
  };

  // ----------------------------------------------------
  // EVENTS FEED & DETAIL MODULES
  // ----------------------------------------------------
  const [eventFilter, setEventFilter] = useState<'upcoming' | 'past' | 'all'>('upcoming');
  const [eventCommentText, setEventCommentText] = useState('');

  const filteredEvents = events.filter(ev => {
    const evDate = new Date(ev.date);
    const today = new Date();
    if (eventFilter === 'upcoming') return evDate >= today;
    if (eventFilter === 'past') return evDate < today;
    return true;
  });

  const handleToggleLikeEvent = (eventId: string) => {
    const updated = events.map(ev => {
      if (ev.id === eventId) {
        const likes = ev.likes.includes(currentUser.id)
          ? ev.likes.filter(id => id !== currentUser.id)
          : [...ev.likes, currentUser.id];
        const newEv = { ...ev, likes };
        if (activeEventDetail?.id === eventId) {
          setActiveEventDetail(newEv);
        }
        return newEv;
      }
      return ev;
    });
    onUpdateEvents(updated);
  };

  const handlePostEventComment = (e: React.FormEvent, eventId: string) => {
    e.preventDefault();
    if (!eventCommentText.trim()) return;

    const newComment = {
      id: 'comm-' + Date.now(),
      userId: currentUser.id,
      userName: currentUser.name,
      userPic: currentUser.profilePic,
      text: eventCommentText.trim(),
      timestamp: Date.now()
    };

    const updated = events.map(ev => {
      if (ev.id === eventId) {
        const comments = [...ev.comments, newComment];
        const newEv = { ...ev, comments };
        if (activeEventDetail?.id === eventId) {
          setActiveEventDetail(newEv);
        }
        return newEv;
      }
      return ev;
    });

    onUpdateEvents(updated);
    setEventCommentText('');
    triggerToast("Comment published!");
  };

  const handleRSVPEvent = (eventId: string, status: 'going' | 'maybe' | 'not_going') => {
    const updated = events.map(ev => {
      if (ev.id === eventId) {
        const rsvps = { ...ev.rsvps, [currentUser.id]: status };
        const newEv = { ...ev, rsvps };
        if (activeEventDetail?.id === eventId) {
          setActiveEventDetail(newEv);
        }
        return newEv;
      }
      return ev;
    });
    onUpdateEvents(updated);
    triggerToast(`RSVP registered: ${status.replace('_', ' ').toUpperCase()}`);
  };

  // ----------------------------------------------------
  // NOTIFICATIONS HUB ACTIONS
  // ----------------------------------------------------
  const unreadNotificationsCount = notifications.filter(n => n.userId === currentUser.id && !n.isRead).length;

  const handleMarkNotificationRead = (notifId: string) => {
    const updated = notifications.map(not => 
      not.id === notifId ? { ...not, isRead: true } : not
    );
    onUpdateNotifications(updated);
  };

  const handleMarkAllNotificationsRead = () => {
    const updated = notifications.map(not => 
      not.userId === currentUser.id ? { ...not, isRead: true } : not
    );
    onUpdateNotifications(updated);
    triggerToast("All alerts cleared as read.");
  };

  // ----------------------------------------------------
  // PROFILE EDIT TIMELINES & PHOTO UPLOADS
  // ----------------------------------------------------
  const [profileEditMode, setProfileEditMode] = useState(false);
  const [profName, setProfName] = useState(currentUser.name);
  const [profHeadline, setProfHeadline] = useState(currentUser.headline);
  const [profAbout, setProfAbout] = useState(currentUser.about);
  const [profLoc, setProfLoc] = useState(currentUser.location);
  const [profPhone, setProfPhone] = useState(currentUser.phone);
  const [profPic, setProfPic] = useState(currentUser.profilePic);
  const [coverPhoto, setCoverPhoto] = useState(currentUser.coverPhoto);

  // Experience and Education editable subform lists
  const [newExpRole, setNewExpRole] = useState('');
  const [newExpComp, setNewExpComp] = useState('');
  const [newExpDur, setNewExpDur] = useState('');

  const [newEduSchool, setNewEduSchool] = useState('');
  const [newEduDegree, setNewEduDegree] = useState('');
  const [newEduDur, setNewEduDur] = useState('');

  const handleAddExperience = () => {
    if (!newExpRole || !newExpComp || !newExpDur) return;
    const newExp = {
      id: 'exp-' + Date.now(),
      role: newExpRole,
      company: newExpComp,
      duration: newExpDur
    };
    const updated = users.map(u => u.id === currentUser.id ? { ...u, experience: [...u.experience, newExp] } : u);
    onUpdateUsers(updated);
    setNewExpRole('');
    setNewExpComp('');
    setNewExpDur('');
    triggerToast("Timeline experience item appended!");
  };

  const handleDeleteExperience = (expId: string) => {
    const updated = users.map(u => u.id === currentUser.id ? { ...u, experience: u.experience.filter(e => e.id !== expId) } : u);
    onUpdateUsers(updated);
    triggerToast("Experience item removed.");
  };

  const handleAddEducation = () => {
    if (!newEduSchool || !newEduDegree || !newEduDur) return;
    const newEdu = {
      id: 'edu-' + Date.now(),
      school: newEduSchool,
      degree: newEduDegree,
      duration: newEduDur
    };
    const updated = users.map(u => u.id === currentUser.id ? { ...u, education: [...u.education, newEdu] } : u);
    onUpdateUsers(updated);
    setNewEduSchool('');
    setNewEduDegree('');
    setNewEduDur('');
    triggerToast("Timeline education item appended!");
  };

  const handleDeleteEducation = (eduId: string) => {
    const updated = users.map(u => u.id === currentUser.id ? { ...u, education: u.education.filter(e => e.id !== eduId) } : u);
    onUpdateUsers(updated);
    triggerToast("Education item removed.");
  };

  const handleSaveProfileBasic = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = users.map(u => u.id === currentUser.id ? {
      ...u,
      name: profName,
      headline: profHeadline,
      about: profAbout,
      location: profLoc,
      phone: profPhone,
      profilePic: profPic,
      coverPhoto: coverPhoto
    } : u);
    onUpdateUsers(updated);
    setProfileEditMode(false);
    triggerToast("Basic profile properties updated.");
  };

  // Mock photo upload selector via Preset URLs to simulate Cloudinary uploads safely
  const PRESET_AVATARS = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
  ];

  const PRESET_COVERS = [
    "https://images.unsplash.com/photo-1557683316-973673baf926?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80",
  ];

  // ----------------------------------------------------
  // SETTINGS BOTTOM SHEETS
  // ----------------------------------------------------
  const [showFAQ, setShowFAQ] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  
  // Security settings forms
  const [newEmail, setNewEmail] = useState('');
  const [newPass, setNewPass] = useState('');

  // Delete account double confirmation inputs
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);

  const handleUpdateEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail) return;
    const updated = users.map(u => u.id === currentUser.id ? { ...u, email: newEmail } : u);
    onUpdateUsers(updated);
    setNewEmail('');
    triggerToast("Email verification links dispatched. Please verify.");
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPass) return;
    const updated = users.map(u => u.id === currentUser.id ? { ...u, password: newPass } : u);
    onUpdateUsers(updated);
    setNewPass('');
    triggerToast("Password properties updated successfully.");
  };

  const handleDeleteAccountDoubleConfirmed = () => {
    if (deleteConfirmText === 'DELETE') {
      const updated = users.filter(u => u.id !== currentUser.id);
      onUpdateUsers(updated);
      onLogout();
      alert("Your alumni record and profile has been scrubbed from directories completely.");
    } else {
      triggerToast("Error: Double confirmation text mismatch!");
    }
  };

  // ----------------------------------------------------
  // CALCULATE ALUMNI NEAR YOU (FIRESTORE SIMULATED DISTANCES)
  // ----------------------------------------------------
  const nearbyAlumni = users
    .filter(u => u.id !== currentUser.id && u.isVerified)
    .map(u => {
      // simulate relative distance
      let dist = 1.2;
      if (u.location !== currentUser.location) {
        dist = Math.floor(Math.random() * 200) + 15;
      } else {
        dist = parseFloat((Math.random() * 8 + 0.5).toFixed(1));
      }
      return { user: u, distance: dist };
    })
    .sort((a, b) => a.distance - b.distance);

  // Total messages unread count badge calculation
  const totalUnreadMessages = messages.filter(m => m.receiverId === currentUser.id && !m.isRead).length;

  return (
    <div className="flex flex-col h-full bg-slate-50 text-gray-800 text-left">
      
      {/* Toast Alert pop */}
      {toastMessage && (
        <div className="fixed top-14 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-4 py-2.5 rounded-full shadow-lg z-50 flex items-center space-x-2 border border-gray-800">
          <Info className="w-4 h-4 text-indigo-400" />
          <span className="font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* ================= HEADER MOBILE SYSTEM BAR ================= */}
      <header className="bg-white border-b border-gray-100 px-4 py-3 shrink-0 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-black text-sm shadow">
            SCC
          </div>
          <div>
            <h1 className="font-extrabold text-xs tracking-tight text-gray-900">St. Cecilia's College</h1>
            <p className="text-[9px] text-gray-400 font-medium">Batch of {currentUser.batch} • {currentUser.course}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Notifications alert bell */}
          <button
            onClick={() => setShowNotificationCenter(!showNotificationCenter)}
            className="p-1.5 hover:bg-gray-50 rounded-full text-gray-500 relative cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[9px] rounded-full flex items-center justify-center font-bold">
                {unreadNotificationsCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* ================= NOTIFICATION CENTER BOTTOM SHEET / SLIDE ================= */}
      {showNotificationCenter && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex justify-end">
          <div className="w-full max-w-sm bg-white h-full shadow-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <h3 className="font-bold text-sm text-gray-900 flex items-center space-x-1.5">
                  <Bell className="w-4 h-4 text-indigo-600" />
                  <span>Real-Time Notifications ({unreadNotificationsCount})</span>
                </h3>
                <button onClick={() => setShowNotificationCenter(false)} className="p-1 text-gray-400 hover:text-gray-600 rounded">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {notifications.filter(n => n.userId === currentUser.id).length === 0 ? (
                <div className="py-12 text-center text-gray-400 text-xs">
                  All clean! No notification feeds currently.
                </div>
              ) : (
                <div className="space-y-2.5 mt-4 overflow-y-auto max-h-[75vh] pr-1">
                  <div className="flex justify-between items-center text-[10px] text-indigo-600 font-bold mb-2">
                    <span>Unread Alerts</span>
                    <button onClick={handleMarkAllNotificationsRead} className="hover:underline cursor-pointer">Mark all as read</button>
                  </div>
                  {notifications.filter(n => n.userId === currentUser.id).map(not => (
                    <div
                      key={not.id}
                      onClick={() => handleMarkNotificationRead(not.id)}
                      className={`p-3 rounded-xl border transition-all text-left relative ${not.isRead ? 'bg-white border-gray-100' : 'bg-indigo-50/50 border-indigo-100'}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="pr-3">
                          <h4 className="font-bold text-xs text-gray-900">{not.title}</h4>
                          <p className="text-[11px] text-gray-600 mt-0.5">{not.message}</p>
                          <span className="text-[9px] text-gray-400 block mt-1">{new Date(not.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        {!not.isRead && <span className="w-2 h-2 bg-indigo-600 rounded-full shrink-0"></span>}
                      </div>

                      {not.type === 'friend_request' && !not.isRead && not.metadata?.senderId && (
                        <div className="flex space-x-2 mt-2 pt-2 border-t border-gray-100">
                          <button
                            onClick={(e) => { e.stopPropagation(); handleAcceptFriendRequest(not.metadata!.senderId!); }}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold px-2 py-1 rounded cursor-pointer"
                          >
                            Accept
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); handleDeclineFriendRequest(not.metadata!.senderId!); }}
                            className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-[10px] font-bold px-2 py-1 rounded cursor-pointer"
                          >
                            Decline
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={() => setShowNotificationCenter(false)}
              className="w-full py-2 bg-gray-50 hover:bg-gray-100 border border-gray-100 rounded-xl text-xs font-semibold text-gray-600 transition-colors cursor-pointer"
            >
              Back to Workspace
            </button>
          </div>
        </div>
      )}

      {/* ================= MAIN SCROLLABLE CONTAINER ================= */}
      <main className="flex-1 overflow-y-auto pb-20">

        {/* 1. ================= HOME TAB ================= */}
        {activeTab === 'home' && (
          <div className="p-4 space-y-5">
            {/* Dynamic Welcome Card */}
            <div className="bg-gradient-to-r from-indigo-700 via-indigo-600 to-indigo-800 text-white p-5 rounded-2xl shadow-md relative overflow-hidden">
              <div className="relative z-10">
                <span className="bg-white/20 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Verified Alumnus Network
                </span>
                <h2 className="text-lg font-bold mt-2">Welcome back, {currentUser.name}!</h2>
                <p className="text-xs text-indigo-100 mt-1">Class of {currentUser.batch} • {currentUser.course}</p>
                
                {!currentUser.isVerified && (
                  <div className="mt-3 p-2 bg-amber-500/80 rounded-lg flex items-start space-x-1.5 text-[10px] font-medium border border-amber-400">
                    <Info className="w-4 h-4 shrink-0 text-white" />
                    <span>Your account verification is pending administrator validation. Profiles remain unsearchable until approved.</span>
                  </div>
                )}
              </div>
              <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-4">
                <Users className="w-48 h-48" />
              </div>
            </div>

            {/* Quick action circles */}
            <div className="grid grid-cols-4 gap-3 text-center">
              <button
                onClick={() => { setActiveTab('events'); setEventFilter('upcoming'); }}
                className="flex flex-col items-center group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                  <Calendar className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-semibold text-gray-600 mt-1.5">Events</span>
              </button>
              <button
                onClick={() => { setActiveTab('network'); setNetworkTab('requests'); }}
                className="flex flex-col items-center group relative cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                  <Users className="w-5 h-5" />
                </div>
                {currentReceivedRequests.length > 0 && (
                  <span className="absolute top-0 right-3 w-4.5 h-4.5 bg-rose-500 text-white text-[8px] rounded-full flex items-center justify-center font-bold border border-white">
                    {currentReceivedRequests.length}
                  </span>
                )}
                <span className="text-[10px] font-semibold text-gray-600 mt-1.5">Requests</span>
              </button>
              <button
                onClick={() => setShowFAQ(true)}
                className="flex flex-col items-center group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-semibold text-gray-600 mt-1.5">FAQs</span>
              </button>
              <button
                onClick={() => { setActiveTab('settings'); }}
                className="flex flex-col items-center group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-gray-100 text-gray-600 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                  <Settings className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-semibold text-gray-600 mt-1.5">Setup</span>
              </button>
            </div>

            {/* Friend requests carousel / cards */}
            {currentReceivedRequests.length > 0 && (
              <div className="bg-amber-50/40 border border-amber-100 rounded-2xl p-4">
                <h3 className="font-bold text-xs uppercase tracking-wider text-amber-900 mb-3 flex items-center">
                  <Users className="w-4 h-4 mr-1.5 text-amber-600" />
                  <span>Pending Friend Requests</span>
                </h3>
                <div className="space-y-2.5">
                  {currentReceivedRequests.slice(0, 2).map(req => (
                    <div key={req.id} className="bg-white p-3 rounded-xl shadow-xs border border-amber-50 flex items-center justify-between">
                      <div className="flex items-center space-x-2.5 min-w-0">
                        <img src={req.profilePic} className="w-9 h-9 rounded-full object-cover shrink-0 cursor-pointer" onClick={() => setActivePublicProfile(req)} alt="" />
                        <div className="truncate text-left">
                          <h4 className="font-bold text-xs text-gray-900 truncate">{req.name}</h4>
                          <p className="text-[10px] text-gray-400">CS Class of {req.batch}</p>
                        </div>
                      </div>
                      <div className="flex space-x-1 shrink-0">
                        <button
                          onClick={() => handleAcceptFriendRequest(req.id)}
                          className="p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors cursor-pointer"
                          title="Accept Request"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeclineFriendRequest(req.id)}
                          className="p-1.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
                          title="Decline"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Platform statistics */}
            <div className="grid grid-cols-3 gap-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-xs">
              <div className="text-center">
                <p className="text-[9px] text-gray-400 font-bold uppercase">Total Members</p>
                <h4 className="text-base font-extrabold text-indigo-600 mt-0.5">{users.length}</h4>
              </div>
              <div className="text-center border-x border-gray-50">
                <p className="text-[9px] text-gray-400 font-bold uppercase">Upcoming Events</p>
                <h4 className="text-base font-extrabold text-amber-600 mt-0.5">{events.length}</h4>
              </div>
              <div className="text-center">
                <p className="text-[9px] text-gray-400 font-bold uppercase">Active Jobs</p>
                <h4 className="text-base font-extrabold text-emerald-600 mt-0.5">{jobs.length}</h4>
              </div>
            </div>

            {/* Curated Announcements (Important priority first) */}
            <div className="space-y-3 text-left">
              <h3 className="font-bold text-xs uppercase tracking-wider text-gray-400">Important Bulletins</h3>
              {announcements.map(ann => (
                <div
                  key={ann.id}
                  onClick={() => setActiveAnnouncement(ann)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${ann.isImportant ? 'bg-rose-50/50 border-rose-100 shadow-sm shadow-rose-50' : 'bg-white border-gray-100'}`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        {ann.isImportant && (
                          <span className="bg-rose-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                            IMPORTANT
                          </span>
                        )}
                        <span className="text-[9px] text-gray-400 font-bold">{ann.date}</span>
                      </div>
                      <h4 className="font-bold text-xs text-gray-900 mt-1">{ann.title}</h4>
                      <p className="text-[11px] text-gray-500 mt-1.5 line-clamp-2 leading-relaxed">{ann.content}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 shrink-0 self-center ml-2" />
                  </div>
                </div>
              ))}
            </div>

            {/* Swipeable Events */}
            <div className="space-y-3 text-left">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-xs uppercase tracking-wider text-gray-400">Upcoming Events</h3>
                <button onClick={() => { setActiveTab('events'); setEventFilter('upcoming'); }} className="text-[10px] text-indigo-600 font-bold flex items-center">
                  <span>Explore all</span>
                  <ArrowRight className="w-3 h-3 ml-0.5" />
                </button>
              </div>
              <div className="flex overflow-x-auto space-x-4 pb-2 scrollbar-none snap-x snap-mandatory">
                {events.map(ev => (
                  <div
                    key={ev.id}
                    onClick={() => setActiveEventDetail(ev)}
                    className="min-w-[260px] max-w-[260px] bg-white rounded-2xl border border-gray-100 overflow-hidden snap-start cursor-pointer shadow-xs hover:shadow-sm transition-all"
                  >
                    <img src={ev.image} className="w-full h-28 object-cover" alt="" />
                    <div className="p-3 space-y-1.5">
                      <span className="text-[9px] text-indigo-600 font-bold uppercase">{ev.date} @ {ev.time}</span>
                      <h4 className="font-bold text-xs text-gray-900 line-clamp-1">{ev.title}</h4>
                      <p className="text-[10px] text-gray-500 flex items-center truncate"><MapPin className="w-3 h-3 mr-0.5 shrink-0" />{ev.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Alumni Near You (Simulated Distance) */}
            <div className="space-y-3 text-left">
              <h3 className="font-bold text-xs uppercase tracking-wider text-gray-400">Alumni Near You</h3>
              <div className="grid grid-cols-2 gap-3">
                {nearbyAlumni.slice(0, 4).map(({ user, distance }) => (
                  <div
                    key={user.id}
                    onClick={() => setActivePublicProfile(user)}
                    className="bg-white p-3 rounded-xl border border-gray-100 flex flex-col justify-between hover:border-indigo-150 transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center space-x-2">
                        <img src={user.profilePic} className="w-8 h-8 rounded-full object-cover shrink-0 shadow-sm" alt="" />
                        <div className="truncate text-left">
                          <h4 className="font-bold text-[11px] text-gray-900 truncate">{user.name}</h4>
                          <p className="text-[9px] text-gray-400">Class of {user.batch}</p>
                        </div>
                      </div>
                      <p className="text-[9px] text-gray-500 mt-2 font-medium line-clamp-2">{user.headline}</p>
                    </div>

                    <div className="flex items-center justify-between border-t border-gray-50 pt-2 mt-2">
                      <span className="text-[8px] text-indigo-700 bg-indigo-50 font-bold px-1.5 py-0.5 rounded-full">{distance} mi away</span>
                      <span className="text-[8px] text-gray-400 font-medium truncate max-w-[50px]">{user.location.split(',')[0]}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 2. ================= NETWORK TAB ================= */}
        {activeTab === 'network' && (
          <div className="p-4 space-y-4 text-left">
            {/* Find alumni header */}
            <div>
              <h2 className="font-extrabold text-sm text-gray-900 uppercase tracking-wide">Alumni Directory</h2>
              <p className="text-[10px] text-gray-500 mt-0.5">Filter by names, majors, and graduated classes.</p>
            </div>

            {/* Directory Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search alumni names, majors, batch (e.g. 2021)..."
                className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                value={networkSearch}
                onChange={(e) => setNetworkSearch(e.target.value)}
              />
            </div>

            {/* Sub navigation Tabs */}
            <div className="grid grid-cols-3 gap-1 bg-gray-100 p-1 rounded-xl text-center text-xs font-semibold">
              <button
                onClick={() => setNetworkTab('connections')}
                className={`py-1.5 rounded-lg transition-colors cursor-pointer ${networkTab === 'connections' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500'}`}
              >
                Friends ({currentFriends.length})
              </button>
              <button
                onClick={() => setNetworkTab('requests')}
                className={`py-1.5 rounded-lg transition-colors cursor-pointer relative ${networkTab === 'requests' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500'}`}
              >
                Requests
                {(currentReceivedRequests.length > 0 || currentSentRequests.length > 0) && (
                  <span className="w-1.5 h-1.5 bg-rose-500 rounded-full inline-block absolute top-1 right-2 animate-ping"></span>
                )}
              </button>
              <button
                onClick={() => setNetworkTab('following')}
                className={`py-1.5 rounded-lg transition-colors cursor-pointer ${networkTab === 'following' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500'}`}
              >
                Following ({currentFollowing.length})
              </button>
            </div>

            {/* Directory result displays */}
            {networkSearch ? (
              <div className="space-y-3">
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Search Output Directory</h4>
                {filteredSearchUsers.length === 0 ? (
                  <div className="text-center py-6 text-xs text-gray-400 bg-white border border-gray-200 rounded-2xl">
                    No matching alumni found. Try adjusting queries.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {filteredSearchUsers.map(user => {
                      const isFriend = currentUser.friends.includes(user.id);
                      const hasSent = currentUser.sentRequests.includes(user.id);
                      const hasReceived = currentUser.receivedRequests.includes(user.id);
                      const isFollowing = currentUser.following.includes(user.id);

                      return (
                        <div key={user.id} className="bg-white p-3 rounded-xl border border-gray-100 flex items-center justify-between">
                          <div className="flex items-center space-x-2.5 min-w-0 cursor-pointer" onClick={() => setActivePublicProfile(user)}>
                            <img src={user.profilePic} className="w-9 h-9 rounded-full object-cover shrink-0 shadow-sm" alt="" />
                            <div className="truncate text-left">
                              <h4 className="font-bold text-xs text-gray-900 truncate">{user.name}</h4>
                              <p className="text-[10px] text-gray-400">{user.course} • Batch {user.batch}</p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-1 shrink-0">
                            {isFriend ? (
                              <button
                                onClick={() => { setActiveChatUser(user); setActiveTab('chat'); }}
                                className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded-lg cursor-pointer"
                              >
                                Message
                              </button>
                            ) : hasSent ? (
                              <button
                                onClick={() => handleCancelFriendRequest(user.id)}
                                className="px-2.5 py-1 bg-gray-100 text-gray-500 text-[10px] font-bold rounded-lg hover:bg-gray-200 cursor-pointer"
                              >
                                Cancel
                              </button>
                            ) : hasReceived ? (
                              <button
                                onClick={() => handleAcceptFriendRequest(user.id)}
                                className="px-2.5 py-1 bg-indigo-600 text-white text-[10px] font-bold rounded-lg cursor-pointer"
                              >
                                Accept
                              </button>
                            ) : (
                              <button
                                onClick={() => handleSendFriendRequest(user.id)}
                                className="px-2.5 py-1 bg-indigo-600 text-white text-[10px] font-bold rounded-lg cursor-pointer"
                              >
                                Connect
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {/* CONNECTIONS SUB-TAB */}
                {networkTab === 'connections' && (
                  currentFriends.length === 0 ? (
                    <div className="text-center py-12 text-xs text-gray-400 bg-white border border-gray-200 rounded-2xl">
                      No active alumni friends yet. Start connecting!
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {currentFriends.map(friend => (
                        <div key={friend.id} className="bg-white p-3 rounded-xl border border-gray-100 flex items-center justify-between">
                          <div className="flex items-center space-x-2.5 min-w-0 cursor-pointer" onClick={() => setActivePublicProfile(friend)}>
                            <img src={friend.profilePic} className="w-10 h-10 rounded-full object-cover shrink-0 shadow-sm" alt="" />
                            <div className="truncate text-left">
                              <h4 className="font-bold text-xs text-gray-900 truncate">{friend.name}</h4>
                              <p className="text-[10px] text-gray-400">{friend.headline}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => { setActiveChatUser(friend); setActiveTab('chat'); }}
                            className="p-1.5 hover:bg-indigo-50 rounded-lg text-indigo-600 transition-colors cursor-pointer shrink-0 ml-2"
                            title="Open Chat"
                          >
                            <MessageSquare className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )
                )}

                {/* REQUESTS SUB-TAB */}
                {networkTab === 'requests' && (
                  <div className="space-y-4">
                    {/* Received */}
                    <div className="space-y-2.5">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Incoming Requests ({currentReceivedRequests.length})</h4>
                      {currentReceivedRequests.length === 0 ? (
                        <p className="text-xs text-gray-400">No incoming connection proposals.</p>
                      ) : (
                        currentReceivedRequests.map(req => (
                          <div key={req.id} className="bg-white p-3 rounded-xl border border-gray-100 flex items-center justify-between animate-fade-in">
                            <div className="flex items-center space-x-2.5 min-w-0 cursor-pointer" onClick={() => setActivePublicProfile(req)}>
                              <img src={req.profilePic} className="w-9 h-9 rounded-full object-cover shrink-0 shadow-sm" alt="" />
                              <div className="truncate text-left">
                                <h4 className="font-bold text-xs text-gray-900 truncate">{req.name}</h4>
                                <p className="text-[10px] text-gray-400">{req.headline}</p>
                              </div>
                            </div>
                            <div className="flex space-x-1 shrink-0">
                              <button
                                onClick={() => handleAcceptFriendRequest(req.id)}
                                className="bg-indigo-600 text-white font-bold text-[10px] px-2 py-1 rounded cursor-pointer"
                              >
                                Accept
                              </button>
                              <button
                                onClick={() => handleDeclineFriendRequest(req.id)}
                                className="bg-gray-100 text-gray-600 font-bold text-[10px] px-2 py-1 rounded cursor-pointer"
                              >
                                Decline
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Sent */}
                    <div className="space-y-2.5 pt-2">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Dispatched Requests ({currentSentRequests.length})</h4>
                      {currentSentRequests.length === 0 ? (
                        <p className="text-xs text-gray-400">No pending sent requests.</p>
                      ) : (
                        currentSentRequests.map(req => (
                          <div key={req.id} className="bg-white p-3 rounded-xl border border-gray-100 flex items-center justify-between">
                            <div className="flex items-center space-x-2.5 min-w-0 cursor-pointer" onClick={() => setActivePublicProfile(req)}>
                              <img src={req.profilePic} className="w-9 h-9 rounded-full object-cover shrink-0 shadow-sm" alt="" />
                              <div className="truncate text-left">
                                <h4 className="font-bold text-xs text-gray-900 truncate">{req.name}</h4>
                                <p className="text-[10px] text-gray-400">Class of {req.batch}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => handleCancelFriendRequest(req.id)}
                              className="bg-gray-100 text-gray-500 font-bold text-[10px] px-2 py-1 rounded cursor-pointer"
                            >
                              Withdraw
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* FOLLOWING SUB-TAB */}
                {networkTab === 'following' && (
                  currentFollowing.length === 0 ? (
                    <div className="text-center py-12 text-xs text-gray-400 bg-white border border-gray-200 rounded-2xl">
                      Not following any other alumni profiles currently.
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {currentFollowing.map(fol => (
                        <div key={fol.id} className="bg-white p-3 rounded-xl border border-gray-100 flex items-center justify-between">
                          <div className="flex items-center space-x-2.5 min-w-0 cursor-pointer" onClick={() => setActivePublicProfile(fol)}>
                            <img src={fol.profilePic} className="w-9 h-9 rounded-full object-cover shrink-0 shadow-sm" alt="" />
                            <div className="truncate text-left">
                              <h4 className="font-bold text-xs text-gray-900 truncate">{fol.name}</h4>
                              <p className="text-[10px] text-gray-400">{fol.headline}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => handleFollowUser(fol.id, false)}
                            className="bg-gray-100 text-gray-600 font-bold text-[10px] px-2.5 py-1 rounded-lg hover:bg-gray-200 cursor-pointer"
                          >
                            Unfollow
                          </button>
                        </div>
                      ))}
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        )}

        {/* 3. ================= CHAT TAB ================= */}
        {activeTab === 'chat' && (
          <div className="h-full flex flex-col justify-between">
            {activeChatUser ? (
              // Individual Chat View
              <div className="flex-1 flex flex-col justify-between h-[75vh]">
                <div className="bg-white px-4 py-2 border-b border-gray-100 flex items-center space-x-3 shrink-0">
                  <button onClick={() => setActiveChatUser(null)} className="text-gray-400 hover:text-gray-600 py-1 cursor-pointer">
                    <ArrowRight className="w-5 h-5 rotate-180" />
                  </button>
                  <img src={activeChatUser.profilePic} className="w-8 h-8 rounded-full object-cover shrink-0 cursor-pointer" onClick={() => setActivePublicProfile(activeChatUser)} alt="" />
                  <div className="text-left min-w-0 flex-1">
                    <h4 className="font-bold text-xs text-gray-900 truncate">{activeChatUser.name}</h4>
                    <span className="text-[9px] text-emerald-500 font-bold flex items-center">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block mr-1"></span>
                      Direct Chat verified
                    </span>
                  </div>
                </div>

                {/* Messages Lists */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50 scrollbar-none">
                  {activeChatMessages.map(msg => {
                    const isMine = msg.senderId === currentUser.id;
                    return (
                      <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[75%] p-3 rounded-2xl text-xs text-left ${isMine ? 'bg-indigo-600 text-white rounded-br-none shadow-xs' : 'bg-white border border-gray-100 text-gray-800 rounded-bl-none shadow-xs'}`}>
                          <p>{msg.text}</p>
                          <span className={`text-[8px] block text-right mt-1 ${isMine ? 'text-indigo-100' : 'text-gray-400'}`}>
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={chatBottomRef} />
                </div>

                {/* Chat Input */}
                <form onSubmit={handleSendMessage} className="bg-white p-3 border-t border-gray-150 shrink-0 flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Type encrypted message copy..."
                    className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none focus:ring-1 focus:ring-indigo-500 text-gray-800"
                    value={chatInputText}
                    onChange={(e) => setChatInputText(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            ) : (
              // Conversations List View
              <div className="p-4 space-y-4">
                <div>
                  <h2 className="font-extrabold text-sm text-gray-900 uppercase tracking-wide">Direct Messages</h2>
                  <p className="text-[10px] text-gray-500 mt-0.5">Encrypted end-to-end between verified St. Cecilia's College graduates.</p>
                </div>

                {/* List Contacts */}
                <div className="space-y-2.5">
                  {users.filter(u => u.id !== currentUser.id && u.isVerified).map(user => {
                    const lastMsg = messages
                      .filter(m => (m.senderId === currentUser.id && m.receiverId === user.id) || (m.senderId === user.id && m.receiverId === currentUser.id))
                      .sort((a, b) => b.timestamp - a.timestamp)[0];

                    const unreadCount = messages.filter(m => m.senderId === user.id && m.receiverId === currentUser.id && !m.isRead).length;

                    return (
                      <div
                        key={user.id}
                        onClick={() => setActiveChatUser(user)}
                        className="bg-white p-3.5 rounded-xl border border-gray-100 flex items-center justify-between hover:shadow-xs transition-shadow cursor-pointer"
                      >
                        <div className="flex items-center space-x-3 min-w-0">
                          <img src={user.profilePic} className="w-10 h-10 rounded-full object-cover shrink-0 shadow-sm" alt="" />
                          <div className="text-left min-w-0">
                            <h4 className="font-bold text-xs text-gray-900 truncate">{user.name}</h4>
                            <p className="text-[11px] text-gray-500 truncate max-w-[180px]">
                              {lastMsg ? lastMsg.text : user.headline}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col items-end shrink-0 ml-2">
                          <span className="text-[9px] text-gray-400">
                            {lastMsg ? new Date(lastMsg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                          </span>
                          {unreadCount > 0 && (
                            <span className="w-5 h-5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center mt-1">
                              {unreadCount}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 4. ================= EVENTS TAB ================= */}
        {activeTab === 'events' && (
          <div className="p-4 space-y-4 text-left">
            <div>
              <h2 className="font-extrabold text-sm text-gray-900 uppercase tracking-wide">Events Calendar</h2>
              <p className="text-[10px] text-gray-500 mt-0.5">Stay connected at workshops, homecomings, and meetups.</p>
            </div>

            {/* Event Filter Buttons */}
            <div className="grid grid-cols-3 gap-1 bg-gray-100 p-1 rounded-xl text-center text-xs font-semibold">
              <button
                onClick={() => setEventFilter('upcoming')}
                className={`py-1.5 rounded-lg transition-colors cursor-pointer ${eventFilter === 'upcoming' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500'}`}
              >
                Upcoming
              </button>
              <button
                onClick={() => setEventFilter('past')}
                className={`py-1.5 rounded-lg transition-colors cursor-pointer ${eventFilter === 'past' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500'}`}
              >
                Past
              </button>
              <button
                onClick={() => setEventFilter('all')}
                className={`py-1.5 rounded-lg transition-colors cursor-pointer ${eventFilter === 'all' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500'}`}
              >
                All
              </button>
            </div>

            {/* Events List display */}
            <div className="space-y-4">
              {filteredEvents.length === 0 ? (
                <div className="text-center py-12 text-xs text-gray-400 bg-white border border-gray-200 rounded-2xl">
                  No events found in this category.
                </div>
              ) : (
                filteredEvents.map(ev => {
                  const myRSVP = ev.rsvps[currentUser.id];
                  return (
                    <div
                      key={ev.id}
                      onClick={() => setActiveEventDetail(ev)}
                      className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-sm transition-all cursor-pointer"
                    >
                      <img src={ev.image} className="w-full h-36 object-cover" alt="" />
                      <div className="p-4 space-y-2">
                        <div className="flex items-center space-x-2">
                          {ev.isVirtual && (
                            <span className="bg-blue-50 text-blue-700 border border-blue-100 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase">
                              VIRTUAL
                            </span>
                          )}
                          {ev.isImportant && (
                            <span className="bg-rose-50 text-rose-700 border border-rose-100 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase">
                              IMPORTANT
                            </span>
                          )}
                          <span className="text-[10px] text-indigo-600 font-bold uppercase">{ev.date} @ {ev.time}</span>
                        </div>

                        <h3 className="font-bold text-sm text-gray-900">{ev.title}</h3>
                        <p className="text-[11px] text-gray-500 flex items-center truncate"><MapPin className="w-3.5 h-3.5 mr-0.5 shrink-0" />{ev.location}</p>

                        <div className="flex items-center justify-between border-t border-gray-50 pt-3 mt-3">
                          <div className="flex space-x-3 text-[10px] text-gray-400">
                            <span className="flex items-center"><Heart className="w-3.5 h-3.5 mr-1 text-rose-500" /> {ev.likes.length}</span>
                            <span className="flex items-center"><MessageCircle className="w-3.5 h-3.5 mr-1 text-indigo-500" /> {ev.comments.length}</span>
                          </div>

                          {/* RSVP status badge */}
                          {myRSVP ? (
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full capitalize ${
                              myRSVP === 'going' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                            }`}>
                              RSVP: {myRSVP}
                            </span>
                          ) : (
                            <span className="text-[9px] text-gray-400 font-medium">Click for RSVP options</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* 5. ================= PROFILE TAB ================= */}
        {activeTab === 'profile' && (
          <div className="space-y-4 text-left">
            {profileEditMode ? (
              // EDITING PROFILE SCREEN
              <form onSubmit={handleSaveProfileBasic} className="p-4 bg-white border-b border-gray-100 space-y-4">
                <div className="flex justify-between items-center border-b border-gray-50 pb-2">
                  <h3 className="font-bold text-xs uppercase tracking-wide text-gray-400">Modify Profile Properties</h3>
                  <button type="button" onClick={() => setProfileEditMode(false)} className="text-xs text-rose-500 font-semibold hover:underline">
                    Cancel
                  </button>
                </div>

                <div className="space-y-3">
                  {/* Photo selector widgets */}
                  <div>
                    <label className="block text-[9px] uppercase tracking-wider font-bold text-gray-400 mb-1">Upload Profile Avatar (Cloudinary Preset Select)</label>
                    <div className="flex space-x-2">
                      {PRESET_AVATARS.map((preset, idx) => (
                        <img
                          key={idx} src={preset} onClick={() => setProfPic(preset)}
                          className={`w-9 h-9 rounded-full object-cover cursor-pointer border-2 ${profPic === preset ? 'border-indigo-600 ring-2 ring-indigo-500/20' : 'border-transparent'}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] uppercase tracking-wider font-bold text-gray-400 mb-1">Upload Cover Photo (Cloudinary Preset Select)</label>
                    <div className="flex space-x-2">
                      {PRESET_COVERS.map((preset, idx) => (
                        <img
                          key={idx} src={preset} onClick={() => setCoverPhoto(preset)}
                          className={`w-14 h-8 rounded object-cover cursor-pointer border-2 ${coverPhoto === preset ? 'border-indigo-600 ring-2 ring-indigo-500/20' : 'border-transparent'}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] uppercase tracking-wider font-bold text-gray-400 mb-0.5">Display Name</label>
                    <input
                      type="text" required className="w-full px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                      value={profName} onChange={(e) => setProfName(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] uppercase tracking-wider font-bold text-gray-400 mb-0.5">Professional Headline</label>
                    <input
                      type="text" className="w-full px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                      value={profHeadline} onChange={(e) => setProfHeadline(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] uppercase tracking-wider font-bold text-gray-400 mb-0.5">Bio Details</label>
                    <textarea
                      rows={2} className="w-full px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                      value={profAbout} onChange={(e) => setProfAbout(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[9px] uppercase tracking-wider font-bold text-gray-400 mb-0.5">Current City</label>
                      <input
                        type="text" className="w-full px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                        value={profLoc} onChange={(e) => setProfLoc(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase tracking-wider font-bold text-gray-400 mb-0.5">Verified Contact</label>
                      <input
                        type="text" className="w-full px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                        value={profPhone} onChange={(e) => setProfPhone(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow cursor-pointer"
                >
                  Save Basic Profile Info
                </button>
              </form>
            ) : (
              // READ ONLY PROFILE VIEW
              <div className="space-y-4">
                {/* Covers + Avatars */}
                <div className="relative">
                  <img src={currentUser.coverPhoto} className="w-full h-28 object-cover" alt="" />
                  <div className="absolute left-4 -bottom-8">
                    <img src={currentUser.profilePic} className="w-16 h-16 rounded-full border-4 border-white object-cover shadow" alt="" />
                  </div>
                  <button
                    onClick={() => setProfileEditMode(true)}
                    className="absolute right-3 bottom-3 bg-white/80 backdrop-blur-xs p-1 rounded text-xs font-semibold hover:bg-white text-gray-800 border border-gray-200 cursor-pointer"
                  >
                    Edit Layout
                  </button>
                </div>

                {/* Profile Core texts */}
                <div className="px-4 pt-6 space-y-1">
                  <h3 className="font-extrabold text-base text-gray-900 flex items-center space-x-1.5">
                    <span>{currentUser.name}</span>
                    {currentUser.isVerified && <CheckCircle className="w-4 h-4 text-indigo-600 shrink-0" />}
                  </h3>
                  <p className="text-xs text-gray-600 font-medium leading-tight">{currentUser.headline}</p>
                  <p className="text-[10px] text-gray-400 flex items-center pt-1"><MapPin className="w-3 h-3 mr-0.5 shrink-0" />{currentUser.location} • {currentUser.phone}</p>
                </div>

                {/* About Bio */}
                <div className="px-4 text-xs text-gray-600 bg-white p-3 border-y border-gray-100 leading-relaxed">
                  <p>{currentUser.about}</p>
                </div>

                {/* Timelines Sections */}
                <div className="px-4 space-y-4">
                  
                  {/* WORK EXPERIENCE */}
                  <div className="space-y-2.5">
                    <div className="flex justify-between items-center border-b border-gray-50 pb-1">
                      <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400">Professional Experience</h4>
                    </div>

                    <div className="space-y-2 bg-white p-3 rounded-xl border border-gray-100">
                      {currentUser.experience.map(exp => (
                        <div key={exp.id} className="flex justify-between items-start text-xs border-b border-gray-50 pb-2 last:border-b-0 last:pb-0">
                          <div>
                            <div className="font-bold text-gray-900">{exp.role}</div>
                            <div className="text-gray-500">{exp.company} • <span className="text-[10px] text-gray-400">{exp.duration}</span></div>
                          </div>
                          <button onClick={() => handleDeleteExperience(exp.id)} className="text-gray-400 hover:text-rose-500 cursor-pointer p-0.5">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}

                      {/* inline experience append */}
                      <div className="pt-2 border-t border-gray-50 mt-2 space-y-2">
                        <p className="text-[10px] font-bold text-indigo-600">Append Career experience:</p>
                        <div className="grid grid-cols-3 gap-1 text-[11px]">
                          <input type="text" placeholder="Role (e.g. Architect)" className="bg-gray-50 border border-gray-200 rounded p-1" value={newExpRole} onChange={(e) => setNewExpRole(e.target.value)} />
                          <input type="text" placeholder="Company (e.g. Google)" className="bg-gray-50 border border-gray-200 rounded p-1" value={newExpComp} onChange={(e) => setNewExpComp(e.target.value)} />
                          <input type="text" placeholder="Duration (e.g. 2018-)" className="bg-gray-50 border border-gray-200 rounded p-1" value={newExpDur} onChange={(e) => setNewExpDur(e.target.value)} />
                        </div>
                        <button type="button" onClick={handleAddExperience} className="w-full py-1 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded">
                          + Add Experience item
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* EDUCATION */}
                  <div className="space-y-2.5">
                    <div className="flex justify-between items-center border-b border-gray-50 pb-1">
                      <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400">Education Details</h4>
                    </div>

                    <div className="space-y-2 bg-white p-3 rounded-xl border border-gray-100">
                      {currentUser.education.map(edu => (
                        <div key={edu.id} className="flex justify-between items-start text-xs border-b border-gray-50 pb-2 last:border-b-0 last:pb-0">
                          <div>
                            <div className="font-bold text-gray-900">{edu.degree}</div>
                            <div className="text-gray-500">{edu.school} • <span className="text-[10px] text-gray-400">{edu.duration}</span></div>
                          </div>
                          <button onClick={() => handleDeleteEducation(edu.id)} className="text-gray-400 hover:text-rose-500 cursor-pointer p-0.5">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}

                      {/* inline education append */}
                      <div className="pt-2 border-t border-gray-50 mt-2 space-y-2">
                        <p className="text-[10px] font-bold text-indigo-600">Append Education credentials:</p>
                        <div className="grid grid-cols-3 gap-1 text-[11px]">
                          <input type="text" placeholder="School (e.g. MIT)" className="bg-gray-50 border border-gray-200 rounded p-1" value={newEduSchool} onChange={(e) => setNewEduSchool(e.target.value)} />
                          <input type="text" placeholder="Degree (e.g. B.S. CS)" className="bg-gray-50 border border-gray-200 rounded p-1" value={newEduDegree} onChange={(e) => setNewEduDegree(e.target.value)} />
                          <input type="text" placeholder="Duration" className="bg-gray-50 border border-gray-200 rounded p-1" value={newEduDur} onChange={(e) => setNewEduDur(e.target.value)} />
                        </div>
                        <button type="button" onClick={handleAddEducation} className="w-full py-1 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded">
                          + Add Education item
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )}
          </div>
        )}

        {/* 6. ================= SETTINGS TAB ================= */}
        {activeTab === 'settings' && (
          <div className="p-4 space-y-5 text-left">
            <div>
              <h2 className="font-extrabold text-sm text-gray-900 uppercase tracking-wide">Account Settings</h2>
              <p className="text-[10px] text-gray-500 mt-0.5">Configure verified credentials and system alerts.</p>
            </div>

            {/* Change Email Form */}
            <form onSubmit={handleUpdateEmail} className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs space-y-3">
              <h3 className="font-bold text-xs text-gray-900 flex items-center"><Mail className="w-4 h-4 mr-1 text-gray-400" /> Change Email (Firebase Verification)</h3>
              <div className="flex space-x-2">
                <input
                  type="email" required placeholder="New email address"
                  className="flex-1 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500 text-gray-800"
                  value={newEmail} onChange={(e) => setNewEmail(e.target.value)}
                />
                <button type="submit" className="bg-indigo-600 text-white font-bold text-[11px] px-3 py-1.5 rounded-lg cursor-pointer">Update</button>
              </div>
            </form>

            {/* Change Password Form */}
            <form onSubmit={handleUpdatePassword} className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs space-y-3">
              <h3 className="font-bold text-xs text-gray-900 flex items-center"><Lock className="w-4 h-4 mr-1 text-gray-400" /> Update Password properties</h3>
              <div className="flex space-x-2">
                <input
                  type="password" required placeholder="New strong password"
                  className="flex-1 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500 text-gray-800"
                  value={newPass} onChange={(e) => setNewPass(e.target.value)}
                />
                <button type="submit" className="bg-indigo-600 text-white font-bold text-[11px] px-3 py-1.5 rounded-lg cursor-pointer">Update</button>
              </div>
            </form>

            {/* Copy User ID & contact support */}
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs space-y-3 text-xs">
              <h3 className="font-bold text-gray-900">Administrative Actions</h3>
              <div className="flex justify-between items-center bg-gray-50 p-2 rounded-lg border border-gray-100">
                <span className="text-[10px] text-gray-500 truncate mr-2">UID: {currentUser.id}</span>
                <button
                  onClick={() => { navigator.clipboard.writeText(currentUser.id); triggerToast("User ID copied to clipboard!"); }}
                  className="text-indigo-600 hover:underline flex items-center text-[10px] font-semibold shrink-0 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5 mr-0.5" /> Copy ID
                </button>
              </div>

              <div className="pt-1.5">
                <a
                  href={`mailto:support@alumni.statetech.edu?subject=Alumni%20Portal%20Support%20-%20${currentUser.id}`}
                  className="text-indigo-600 font-bold hover:underline flex items-center cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4 mr-1 shrink-0" /> Contact Support via mailto
                </a>
              </div>
            </div>

            {/* Policy & FAQ sheets */}
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs space-y-2 text-xs font-semibold text-gray-700">
              <button onClick={() => setShowFAQ(true)} className="w-full flex items-center justify-between py-1.5 border-b border-gray-50 cursor-pointer">
                <span>Frequently Asked Questions (FAQ)</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
              <button onClick={() => setShowPrivacy(true)} className="w-full flex items-center justify-between py-1.5 border-b border-gray-50 cursor-pointer">
                <span>Privacy & Security Policy</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
            </div>

            {/* LOG OUT */}
            <button
              onClick={() => { if (confirm("Log out of current verified session?")) onLogout(); }}
              className="w-full py-2.5 bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 font-bold text-xs rounded-xl flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Log out of current Alumni Account</span>
            </button>

            {/* DELETE ACCOUNT DOUBLE CONFIRMATION */}
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 space-y-2">
              <h3 className="font-bold text-xs text-rose-950 flex items-center">
                <AlertTriangle className="w-4 h-4 mr-1 text-rose-700" />
                Scrub and Delete Alumni Profile
              </h3>
              <p className="text-[10px] text-rose-800 leading-normal">This action permanently deletes all associated timelines, friend request networks, and verifications from the St. Cecilia's College central servers. This cannot be undone.</p>
              
              {!showDeleteConfirmation ? (
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirmation(true)}
                  className="bg-rose-600 text-white font-bold text-[10px] px-3 py-1.5 rounded-lg cursor-pointer"
                >
                  Initiate Deletion Protocol
                </button>
              ) : (
                <div className="space-y-2 animate-fade-in pt-1 border-t border-rose-100">
                  <p className="text-[10px] text-rose-950 font-bold">Type exactly <span className="underline select-all bg-rose-200 px-1 py-0.5 rounded">DELETE</span> to authorize scrub:</p>
                  <div className="flex space-x-2">
                    <input
                      type="text" className="bg-white border border-rose-300 rounded-lg p-1.5 text-xs outline-none focus:ring-1 focus:ring-rose-500 text-gray-800"
                      value={deleteConfirmText} onChange={(e) => setDeleteConfirmText(e.target.value)}
                    />
                    <button
                      type="button" onClick={handleDeleteAccountDoubleConfirmed}
                      className="bg-rose-700 text-white font-bold text-[10px] px-3 py-1 rounded-lg cursor-pointer shrink-0"
                    >
                      Scrub Record
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* ==================================================== */}
      {/* OVERLAYS: BOTTOM SHEETS & DIALOGS */}
      {/* ==================================================== */}

      {/* 1. ANNOUNCEMENT DETAIL SHEET */}
      {activeAnnouncement && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-end justify-center">
          <div className="bg-white w-full max-w-sm rounded-t-3xl p-5 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto animate-slide-up text-left">
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-2">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <Award className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <span className="text-[9px] text-gray-400 font-bold block">{activeAnnouncement.date}</span>
                  <span className="text-[10px] text-indigo-600 font-semibold uppercase">Official Bulletin</span>
                </div>
              </div>
              <button onClick={() => setActiveAnnouncement(null)} className="p-1 text-gray-400 hover:text-gray-600 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <h3 className="font-extrabold text-sm text-gray-900 leading-tight">{activeAnnouncement.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100">{activeAnnouncement.content}</p>
            </div>

            <div className="flex items-center space-x-2.5 pt-3 border-t border-gray-50 text-xs text-gray-400">
              <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full">Encrypted Broadcast</span>
              <span>St. Cecilia's Coordinator Verified</span>
            </div>
          </div>
        </div>
      )}

      {/* 2. EVENT DETAIL SCREEN OVERLAY */}
      {activeEventDetail && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-end justify-center">
          <div className="bg-white w-full max-w-sm rounded-t-3xl shadow-2xl max-h-[90vh] overflow-y-auto animate-slide-up text-left flex flex-col justify-between">
            <div className="relative shrink-0">
              <img src={activeEventDetail.image} className="w-full h-44 object-cover" alt="" />
              <button onClick={() => setActiveEventDetail(null)} className="absolute right-3 top-3 bg-white/85 p-1 rounded-full text-gray-600 hover:bg-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-4 flex-1 overflow-y-auto scrollbar-none">
              <div className="space-y-1">
                <span className="text-[10px] text-indigo-600 font-bold uppercase block">{activeEventDetail.date} • {activeEventDetail.time}</span>
                <h3 className="font-extrabold text-sm text-gray-900 leading-tight">{activeEventDetail.title}</h3>
                <p className="text-xs text-gray-500 flex items-center pt-0.5"><MapPin className="w-3.5 h-3.5 mr-0.5 text-gray-400 shrink-0" />{activeEventDetail.location}</p>
              </div>

              {/* RSVP status widgets */}
              <div className="bg-indigo-50/50 p-3 rounded-xl border border-indigo-100 text-xs space-y-2 text-left">
                <p className="font-bold text-indigo-900">Your RSVP Response Status:</p>
                <div className="grid grid-cols-3 gap-1.5 text-center">
                  <button
                    onClick={() => handleRSVPEvent(activeEventDetail.id, 'going')}
                    className={`py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${activeEventDetail.rsvps[currentUser.id] === 'going' ? 'bg-indigo-600 text-white shadow-xs' : 'bg-white border border-gray-200 text-gray-600'}`}
                  >
                    Going
                  </button>
                  <button
                    onClick={() => handleRSVPEvent(activeEventDetail.id, 'maybe')}
                    className={`py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${activeEventDetail.rsvps[currentUser.id] === 'maybe' ? 'bg-indigo-600 text-white shadow-xs' : 'bg-white border border-gray-200 text-gray-600'}`}
                  >
                    Maybe
                  </button>
                  <button
                    onClick={() => handleRSVPEvent(activeEventDetail.id, 'not_going')}
                    className={`py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${activeEventDetail.rsvps[currentUser.id] === 'not_going' ? 'bg-indigo-600 text-white shadow-xs' : 'bg-white border border-gray-200 text-gray-600'}`}
                  >
                    No
                  </button>
                </div>
              </div>

              <div className="text-xs text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100">
                <p>{activeEventDetail.description}</p>
              </div>

              {/* Likes and commenting sub-module */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between text-xs border-b border-gray-50 pb-2">
                  <button
                    onClick={() => handleToggleLikeEvent(activeEventDetail.id)}
                    className="flex items-center space-x-1 font-bold text-gray-500 hover:text-rose-600 cursor-pointer"
                  >
                    <Heart className={`w-4 h-4 ${activeEventDetail.likes.includes(currentUser.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
                    <span>{activeEventDetail.likes.includes(currentUser.id) ? 'Liked' : 'Like'} ({activeEventDetail.likes.length})</span>
                  </button>
                  <span className="text-gray-400 font-medium">{activeEventDetail.comments.length} Comments logged</span>
                </div>

                {/* comments thread */}
                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                  {activeEventDetail.comments.map(comm => (
                    <div key={comm.id} className="bg-gray-50 p-2 rounded-xl text-[11px] text-left">
                      <div className="flex items-center space-x-1.5 font-bold text-gray-900 mb-0.5">
                        <img src={comm.userPic} className="w-4 h-4 rounded-full object-cover shrink-0" alt="" />
                        <span>{comm.userName}</span>
                      </div>
                      <p className="text-gray-600">{comm.text}</p>
                    </div>
                  ))}
                </div>

                {/* post comment input */}
                <form onSubmit={(e) => handlePostEventComment(e, activeEventDetail.id)} className="flex space-x-2">
                  <input
                    type="text" required placeholder="Write a comment..."
                    className="flex-1 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none"
                    value={eventCommentText} onChange={(e) => setEventCommentText(e.target.value)}
                  />
                  <button type="submit" className="bg-indigo-600 text-white font-bold text-[10px] px-2.5 rounded-lg shrink-0 cursor-pointer">Post</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. PUBLIC PROFILE DETAILS BOX */}
      {activePublicProfile && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-end justify-center">
          <div className="bg-white w-full max-w-sm rounded-t-3xl shadow-2xl max-h-[85vh] overflow-y-auto animate-slide-up text-left">
            {/* Header profile cards */}
            <div className="relative shrink-0">
              <img src={activePublicProfile.coverPhoto} className="w-full h-24 object-cover" alt="" />
              <button onClick={() => setActivePublicProfile(null)} className="absolute right-3 top-3 bg-white/85 p-1 rounded-full text-gray-600 hover:bg-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
              <div className="absolute left-4 -bottom-6">
                <img src={activePublicProfile.profilePic} className="w-14 h-14 rounded-full border-4 border-white object-cover shadow" alt="" />
              </div>
            </div>

            <div className="p-4 pt-8 space-y-4">
              <div className="space-y-1">
                <h3 className="font-extrabold text-sm text-gray-900 flex items-center space-x-1.5">
                  <span>{activePublicProfile.name}</span>
                  {activePublicProfile.isVerified && <CheckCircle className="w-4 h-4 text-indigo-600 shrink-0" />}
                </h3>
                <p className="text-[11px] text-gray-600 leading-snug">{activePublicProfile.headline}</p>
                <p className="text-[10px] text-gray-400 flex items-center"><MapPin className="w-3 h-3 mr-0.5 shrink-0" />{activePublicProfile.location}</p>
              </div>

              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 text-xs text-gray-600 leading-relaxed">
                <p>{activePublicProfile.about}</p>
              </div>

              {/* Timelines experiences read-only */}
              <div className="space-y-3">
                <h4 className="font-bold text-[10px] uppercase tracking-wider text-gray-400 border-b border-gray-100 pb-0.5">Professional Background</h4>
                {activePublicProfile.experience.length === 0 ? (
                  <p className="text-[10px] text-gray-400">No work experiences declared.</p>
                ) : (
                  activePublicProfile.experience.map(exp => (
                    <div key={exp.id} className="text-xs">
                      <span className="font-bold text-gray-800 block">{exp.role}</span>
                      <span className="text-gray-500">{exp.company} • <span className="text-[10px] text-gray-400">{exp.duration}</span></span>
                    </div>
                  ))
                )}
              </div>

              <div className="space-y-3 pt-1">
                <h4 className="font-bold text-[10px] uppercase tracking-wider text-gray-400 border-b border-gray-100 pb-0.5">Academic Background</h4>
                {activePublicProfile.education.length === 0 ? (
                  <p className="text-[10px] text-gray-400">No educational items declared.</p>
                ) : (
                  activePublicProfile.education.map(edu => (
                    <div key={edu.id} className="text-xs">
                      <span className="font-bold text-gray-800 block">{edu.degree}</span>
                      <span className="text-gray-500">{edu.school} • <span className="text-[10px] text-gray-400">{edu.duration}</span></span>
                    </div>
                  ))
                )}
              </div>

              {/* Action items */}
              <div className="flex space-x-2 pt-2 border-t border-gray-50">
                {currentUser.friends.includes(activePublicProfile.id) ? (
                  <button
                    onClick={() => { setActivePublicProfile(null); setActiveChatUser(activePublicProfile); setActiveTab('chat'); }}
                    className="flex-1 py-2 bg-indigo-600 text-white font-bold text-xs rounded-xl text-center cursor-pointer shadow-xs"
                  >
                    Direct Message
                  </button>
                ) : currentUser.sentRequests.includes(activePublicProfile.id) ? (
                  <button
                    onClick={() => handleCancelFriendRequest(activePublicProfile.id)}
                    className="flex-1 py-2 bg-gray-150 text-gray-500 font-bold text-xs rounded-xl text-center cursor-pointer"
                  >
                    Cancel Sent Request
                  </button>
                ) : currentUser.receivedRequests.includes(activePublicProfile.id) ? (
                  <button
                    onClick={() => handleAcceptFriendRequest(activePublicProfile.id)}
                    className="flex-1 py-2 bg-indigo-600 text-white font-bold text-xs rounded-xl text-center cursor-pointer shadow-xs"
                  >
                    Accept Connection
                  </button>
                ) : (
                  <button
                    onClick={() => handleSendFriendRequest(activePublicProfile.id)}
                    className="flex-1 py-2 bg-indigo-600 text-white font-bold text-xs rounded-xl text-center cursor-pointer shadow-xs"
                  >
                    Connect Alumni
                  </button>
                )}

                {/* Follow unfollow */}
                {currentUser.following.includes(activePublicProfile.id) ? (
                  <button
                    onClick={() => handleFollowUser(activePublicProfile.id, false)}
                    className="px-3 py-2 bg-gray-100 text-gray-600 font-semibold text-xs rounded-xl cursor-pointer"
                  >
                    Unfollow
                  </button>
                ) : (
                  <button
                    onClick={() => handleFollowUser(activePublicProfile.id, true)}
                    className="px-3 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 font-semibold text-xs rounded-xl cursor-pointer"
                  >
                    Follow
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. HELP & FAQ MODAL */}
      {showFAQ && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-end justify-center">
          <div className="bg-white w-full max-w-sm rounded-t-3xl p-5 space-y-4 shadow-2xl max-h-[80vh] overflow-y-auto animate-slide-up text-left">
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <h3 className="font-extrabold text-sm text-indigo-900">Alumni Help & FAQs</h3>
              <button onClick={() => setShowFAQ(false)} className="p-1 text-gray-400 hover:text-gray-600 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-3.5 text-xs">
              <div>
                <h4 className="font-bold text-gray-900">Q: Why is my profile unverified?</h4>
                <p className="text-gray-600 mt-1">A: New alumni registrations are cross-referenced with the University registrar roster. Verification takes 1-2 administrative business days.</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Q: Who can I message?</h4>
                <p className="text-gray-600 mt-1">A: Encrypted chat credentials are strictly restricted to alumni-to-alumni connection pairs who have accepted invitations.</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Q: How do I change my security email?</h4>
                <p className="text-gray-600 mt-1">A: Navigate to Settings, enter your new email, and press verification. Ensure you verify the incoming simulation links.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. PRIVACY POLICY MODAL */}
      {showPrivacy && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-end justify-center">
          <div className="bg-white w-full max-w-sm rounded-t-3xl p-5 space-y-4 shadow-2xl max-h-[80vh] overflow-y-auto animate-slide-up text-left">
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <h3 className="font-extrabold text-sm text-indigo-900">Privacy & Security Policies</h3>
              <button onClick={() => setShowPrivacy(false)} className="p-1 text-gray-400 hover:text-gray-600 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-3.5 text-xs text-gray-600 leading-relaxed">
              <p>Your academic metadata remains protected by encryption keys. Direct chat records are stored locally with encryption and verified solely against roster validation logs.</p>
              <p>We do not sell personal telemetry, phone records, or current geographic GPS coordinates to third-party organizations.</p>
            </div>
          </div>
        </div>
      )}

      {/* ================= FIXED BOTTOM TAB NAVIGATION BAR ================= */}
      <nav className="bg-white border-t border-gray-150 px-4 py-2 shrink-0 flex justify-between items-center fixed bottom-0 left-0 right-0 z-40 shadow-lg">
        <button
          onClick={() => { setActiveTab('home'); setActiveChatUser(null); }}
          className={`flex flex-col items-center py-1 cursor-pointer transition-colors ${activeTab === 'home' ? 'text-indigo-600 font-bold' : 'text-gray-400'}`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[9px] mt-0.5">Home</span>
        </button>

        <button
          onClick={() => { setActiveTab('network'); setActiveChatUser(null); }}
          className={`flex flex-col items-center py-1 cursor-pointer transition-colors relative ${activeTab === 'network' ? 'text-indigo-600 font-bold' : 'text-gray-400'}`}
        >
          <Users className="w-5 h-5" />
          {currentReceivedRequests.length > 0 && (
            <span className="absolute top-1 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-ping"></span>
          )}
          <span className="text-[9px] mt-0.5">Network</span>
        </button>

        <button
          onClick={() => { setActiveTab('chat'); }}
          className={`flex flex-col items-center py-1 cursor-pointer transition-colors relative ${activeTab === 'chat' ? 'text-indigo-600 font-bold' : 'text-gray-400'}`}
        >
          <MessageSquare className="w-5 h-5" />
          {totalUnreadMessages > 0 && (
            <span className="absolute top-0.5 right-1 w-4 h-4 bg-rose-500 text-white text-[8px] rounded-full flex items-center justify-center font-bold">
              {totalUnreadMessages}
            </span>
          )}
          <span className="text-[9px] mt-0.5">Messages</span>
        </button>

        <button
          onClick={() => { setActiveTab('events'); setActiveChatUser(null); }}
          className={`flex flex-col items-center py-1 cursor-pointer transition-colors ${activeTab === 'events' ? 'text-indigo-600 font-bold' : 'text-gray-400'}`}
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[9px] mt-0.5">Events</span>
        </button>

        <button
          onClick={() => { setActiveTab('profile'); setActiveChatUser(null); }}
          className={`flex flex-col items-center py-1 cursor-pointer transition-colors ${activeTab === 'profile' ? 'text-indigo-600 font-bold' : 'text-gray-400'}`}
        >
          <UserIcon className="w-5 h-5" />
          <span className="text-[9px] mt-0.5">Profile</span>
        </button>

        <button
          onClick={() => { setActiveTab('settings'); setActiveChatUser(null); }}
          className={`flex flex-col items-center py-1 cursor-pointer transition-colors ${activeTab === 'settings' ? 'text-indigo-600 font-bold' : 'text-gray-400'}`}
        >
          <Settings className="w-5 h-5" />
          <span className="text-[9px] mt-0.5">Settings</span>
        </button>
      </nav>
    </div>
  );
}
