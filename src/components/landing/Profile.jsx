import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, User, Mail, Phone, Lock, CreditCard, Cpu, ShieldCheck, Sun, Moon, LogOut, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(true); 
  const [isEditing, setIsEditing] = useState(false);
  const securitySectionRef = useRef(null);

  const [userData, setUserData] = useState(null);
  const [newName, setNewName] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    const userString = localStorage.getItem('user');
    if (userString) {
      try {
        const parsedData = JSON.parse(userString);
        setUserData(parsedData);
        setNewName(parsedData.username || "");
      } catch (error) {
        console.error("Error parsing user data:", error);
        toast.error("Failed to load profile data");
      }
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleEditToggle = () => {
    const nextState = !isEditing;
    setIsEditing(nextState);
    if (nextState) {
      setTimeout(() => {
        securitySectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  };

  const handleUpdateProfile = () => {
    toast.success("Profile updated successfully!");
    setIsEditing(false);
  };

  const handleLogout = () => {
    localStorage.clear();
    toast.success("Logged out successfully");
    navigate('/login');
  };

  if (!userData) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-all duration-500 ${isDarkMode ? 'bg-[#09090b] text-white' : 'bg-[#f8fafc] text-slate-900'} font-sans p-4 lg:p-10`}>
      <Toaster position="top-right" />
      
      {/* Header with Glassmorphism */}
      <div className="max-w-6xl mx-auto flex items-center justify-between mb-12">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate(-1)} 
            className={`p-3 rounded-2xl transition-all active:scale-90 ${isDarkMode ? 'bg-[#18181b] hover:bg-[#27272a] border border-white/5' : 'bg-white hover:bg-slate-100 border border-slate-200 shadow-sm'}`}
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Profile</h1>
            <p className={`text-sm ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Manage your account settings and preferences</p>
          </div>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)} 
            className={`p-3 rounded-2xl transition-all active:rotate-12 ${isDarkMode ? 'bg-[#18181b] text-yellow-400 border border-white/5' : 'bg-white text-slate-600 border border-slate-200 shadow-sm'}`}
          >
            {isDarkMode ? <Sun size={22} /> : <Moon size={22} />}
          </button>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all font-bold text-sm"
          >
            <LogOut size={18} /> <span className="hidden md:inline">Sign Out</span>
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Sidebar: Minimalist Profile Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className={`p-8 rounded-[40px] relative overflow-hidden ${isDarkMode ? 'bg-[#18181b] border border-white/5' : 'bg-white border border-slate-200 shadow-xl shadow-slate-200/50'}`}>
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700 p-1 mb-6 shadow-2xl">
                <div className={`w-full h-full rounded-full flex items-center justify-center text-4xl font-black text-white ${isDarkMode ? 'bg-[#18181b]' : 'bg-white'} border-4 border-transparent bg-clip-border`}>
                  <span className="bg-gradient-to-br from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    {userData.username?.[0]?.toUpperCase()}
                  </span>
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-1">{userData.username}</h2>
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter mb-8 ${isDarkMode ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
                <CheckCircle size={12} /> {userData.role || 'User'} • {userData.membership_name || 'Basic'}
              </div>
              
              <button 
                onClick={handleEditToggle}
                className={`w-full py-4 rounded-2xl font-bold text-sm transition-all active:scale-95 flex items-center justify-center gap-3 ${isDarkMode ? 'bg-white text-black hover:bg-slate-200' : 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg'}`}
              >
                <User size={18} /> {isEditing ? 'Cancel Editing' : 'Edit Account'}
              </button>
            </div>
          </div>

          <div className={`p-8 rounded-[40px] ${isDarkMode ? 'bg-[#18181b] border border-white/5' : 'bg-white border border-slate-200 shadow-lg shadow-slate-200/50'}`}>
            <h3 className={`text-xs font-bold uppercase tracking-widest mb-6 flex items-center gap-3 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
              <Cpu size={18} className="text-indigo-500" /> Active Models
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {['DeepSeek R1', 'HuggingFace GTE', 'Healthcare RAG'].map((model, i) => (
                <div key={i} className={`px-5 py-3 rounded-2xl text-xs font-bold border transition-all ${isDarkMode ? 'bg-[#09090b] border-white/5 hover:border-indigo-500/50' : 'bg-slate-50 border-slate-200 hover:border-indigo-300'}`}>
                  {model}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Content Area: Modern Form UI */}
        <div className="lg:col-span-8 space-y-8">
          
          <div className={`p-10 rounded-[40px] ${isDarkMode ? 'bg-[#18181b] border border-white/5' : 'bg-white border border-slate-200 shadow-xl shadow-slate-200/50'}`}>
            <h3 className={`text-xs font-bold uppercase tracking-widest mb-10 flex items-center gap-3 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
              <ShieldCheck size={20} className="text-emerald-500" /> Personal Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="md:col-span-2">
                <label className={`text-xs font-bold mb-3 block ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Display Name</label>
                <input 
                  type="text" 
                  disabled={!isEditing}
                  value={isEditing ? newName : userData.username}
                  onChange={(e) => setNewName(e.target.value)}
                  className={`w-full px-6 py-4 rounded-2xl border transition-all text-sm font-medium focus:ring-4 focus:ring-blue-500/20 outline-none ${isDarkMode ? 'bg-[#09090b] border-white/5 text-white placeholder-slate-700' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
                />
              </div>
              <div>
                <label className={`text-xs font-bold mb-3 block ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Email</label>
                <div className={`flex items-center gap-4 px-6 py-4 rounded-2xl border ${isDarkMode ? 'bg-[#09090b]/50 border-white/5 text-slate-500' : 'bg-slate-100 border-slate-200 text-slate-400'}`}>
                  <Mail size={18} /> <span className="text-sm font-medium">{userData.email}</span>
                </div>
              </div>
              <div>
                <label className={`text-xs font-bold mb-3 block ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Phone</label>
                <div className={`flex items-center gap-4 px-6 py-4 rounded-2xl border ${isDarkMode ? 'bg-[#09090b]/50 border-white/5 text-slate-500' : 'bg-slate-100 border-slate-200 text-slate-400'}`}>
                  <Phone size={18} /> <span className="text-sm font-medium">{userData.phone || "Not Linked"}</span>
                </div>
              </div>
            </div>
          </div>

          {isEditing && (
            <div 
              ref={securitySectionRef} 
              className={`p-10 rounded-[40px] border-2 border-blue-500/30 animate-all ${isDarkMode ? 'bg-[#18181b]' : 'bg-white shadow-2xl shadow-blue-500/10'}`}
            >
              <h3 className={`text-xs font-bold uppercase tracking-widest mb-10 flex items-center gap-3 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                <Lock size={20} className="text-rose-500" /> Security
              </h3>
              <div className="space-y-6">
                <input 
                  type="password" 
                  placeholder="Current Password" 
                  value={oldPassword} 
                  onChange={(e) => setOldPassword(e.target.value)} 
                  className={`w-full px-6 py-4 rounded-2xl border outline-none focus:ring-4 focus:ring-blue-500/20 ${isDarkMode ? 'bg-[#09090b] border-white/5' : 'bg-slate-50 border-slate-200'}`} 
                />
                <input 
                  type="password" 
                  placeholder="New Password" 
                  value={newPassword} 
                  onChange={(e) => setNewPassword(e.target.value)} 
                  className={`w-full px-6 py-4 rounded-2xl border outline-none focus:ring-4 focus:ring-blue-500/20 ${isDarkMode ? 'bg-[#09090b] border-white/5' : 'bg-slate-50 border-slate-200'}`} 
                />
                <button 
                  onClick={handleUpdateProfile} 
                  className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl transition-all shadow-xl shadow-blue-500/20 active:scale-[0.98]"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {!isEditing && (
            <div className={`p-10 rounded-[40px] ${isDarkMode ? 'bg-[#18181b] border border-white/5' : 'bg-white border border-slate-200 shadow-xl shadow-slate-200/50'}`}>
              <h3 className={`text-xs font-bold uppercase tracking-widest mb-8 flex items-center gap-3 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                <CreditCard size={20} className="text-amber-500" /> Billing History
              </h3>
              <div className="space-y-4">
                <div className={`flex justify-between items-center p-6 rounded-[28px] ${isDarkMode ? 'bg-[#09090b]' : 'bg-slate-50 border border-slate-100'}`}>
                   <div className="flex items-center gap-4">
                      <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-500">
                        <CheckCircle size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-sm">Health Pro Membership</p>
                        <p className={`text-xs ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Billed on {new Date(userData.last_login).toLocaleDateString()}</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="font-black text-sm">$19.99</p>
                      <span className="text-[10px] font-bold text-emerald-500 uppercase">Paid</span>
                   </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ProfilePage;