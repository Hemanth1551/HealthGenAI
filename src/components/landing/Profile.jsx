import React, { useState, useRef } from 'react'; // 1. Added useRef
import { ArrowLeft, User, Mail, Phone, Lock, CreditCard, Cpu, ShieldCheck, Sun, Moon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(true); 
  const [isEditing, setIsEditing] = useState(false);
  
  // --- 2. Create the Reference for Auto-Scroll ---
  const securitySectionRef = useRef(null);

  const [userData, setUserData] = useState({
    username: localStorage.getItem('username') || 'Hemanth',
    email: 'hemanth@example.com',
    phone: '+91 9876543210',
    modelAccess: ['Gemini 1.5 Pro', 'GPT-4o', 'Groq Llama 3']
  });

  const [newName, setNewName] = useState(userData.username);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtpField, setShowOtpField] = useState(false);

  // --- 3. Optimized Toggle with Auto-Scroll ---
  const handleEditToggle = () => {
    const nextState = !isEditing;
    setIsEditing(nextState);

    if (nextState) {
      // Small timeout allows React to render the Lock section before scrolling
      setTimeout(() => {
        securitySectionRef.current?.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center' 
        });
      }, 100);
    }
  };

  const handleUpdateProfile = () => {
    toast.success("Profile updated successfully!");
    setIsEditing(false);
  };

  const handleSendOtp = () => {
    toast.success("OTP sent to your email!");
    setShowOtpField(true);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-[#131314] text-[#e3e3e3]' : 'bg-[#f0f2f5] text-[#1f1f1f]'} font-sans p-4 lg:p-10`}>
      <Toaster />
      
      <div className="max-w-5xl mx-auto flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className={`p-2 rounded-full ${isDarkMode ? 'hover:bg-[#333537]' : 'hover:bg-gray-200'} transition-colors`}>
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold tracking-tight">Account Settings</h1>
        </div>

        <button 
          onClick={() => setIsDarkMode(!isDarkMode)} 
          className={`p-3 rounded-xl transition-all ${isDarkMode ? 'bg-[#1e1f20] text-yellow-400 hover:bg-[#333537]' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 shadow-sm'}`}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        <div className="lg:col-span-4">
          <div className={`p-5 rounded-[32px] ${isDarkMode ? 'bg-[#1e1f20]' : 'bg-white border border-gray-200'} flex flex-col items-center justify-center text-center shadow-sm`}>
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-2xl font-bold text-white mb-2 shadow-md">
              {userData.username[0]}
            </div>
            <h2 className="text-lg font-bold leading-tight">{userData.username}</h2>
            <p className="text-[10px] text-gray-500 mb-4 uppercase tracking-wider font-bold">Premium Member</p>
            <button 
              onClick={handleEditToggle} // Using the new scroll toggle
              className="w-full py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-500 transition-all active:scale-95 shadow-sm"
            >
              {isEditing ? 'View Profile' : 'Edit Profile'}
            </button>
          </div>

          <div className={`p-6 rounded-[32px] mt-6 ${isDarkMode ? 'bg-[#1e1f20]' : 'bg-white border border-gray-200 shadow-sm'}`}>
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Cpu size={16} className="text-purple-400" /> AI Model Access
            </h3>
            <div className="flex flex-wrap gap-2">
              {userData.modelAccess.map((model, i) => (
                <span key={i} className={`px-4 py-1.5 rounded-full text-[10px] font-bold border ${isDarkMode ? 'bg-[#131314] border-gray-800' : 'bg-gray-100 border-gray-200'}`}>
                  {model}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className={`p-6 rounded-[32px] ${isDarkMode ? 'bg-[#1e1f20]' : 'bg-white border border-gray-200 shadow-sm'}`}>
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <User size={16} className="text-blue-400" /> Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Full Name</label>
                <input 
                  type="text" 
                  disabled={!isEditing}
                  value={isEditing ? newName : userData.username}
                  onChange={(e) => setNewName(e.target.value)}
                  className={`w-full mt-1 px-4 py-2.5 rounded-xl border ${isDarkMode ? 'bg-[#131314] border-gray-800' : 'bg-gray-50 border-gray-200'} focus:outline-none focus:border-blue-500 transition-all text-sm`}
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Email</label>
                <input type="text" disabled value={userData.email} className={`w-full mt-1 px-4 py-2.5 rounded-xl border ${isDarkMode ? 'bg-[#131314]/50 border-gray-800' : 'bg-gray-100 border-gray-200'} cursor-not-allowed text-sm opacity-70`} />
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Phone</label>
                <input type="text" disabled value={userData.phone} className={`w-full mt-1 px-4 py-2.5 rounded-xl border ${isDarkMode ? 'bg-[#131314]/50 border-gray-800' : 'bg-gray-100 border-gray-200'} cursor-not-allowed text-sm opacity-70`} />
              </div>
            </div>
          </div>

          {/* --- 4. Added securitySectionRef to this Div --- */}
          {isEditing && (
            <div 
              ref={securitySectionRef} 
              className={`p-6 rounded-[32px] border-2 border-blue-500/30 ${isDarkMode ? 'bg-[#1e1f20]' : 'bg-white shadow-sm'} animate-reveal`}
            >
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Lock size={16} className="text-purple-400" /> Security Settings
              </h3>
              <div className="space-y-4">
                <input type="password" placeholder="Old Password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} className={`w-full px-4 py-2.5 rounded-xl border ${isDarkMode ? 'bg-[#131314] border-gray-800' : 'bg-gray-50 border-gray-200'} text-sm`} />
                <div className="flex gap-2">
                    <input type="password" placeholder="New Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className={`flex-grow px-4 py-2.5 rounded-xl border ${isDarkMode ? 'bg-[#131314] border-gray-800' : 'bg-gray-50 border-gray-200'} text-sm`} />
                    <button onClick={handleSendOtp} className="px-4 bg-purple-600 text-white rounded-xl text-[10px] font-bold">Get OTP</button>
                </div>
                {showOtpField && (
                    <input type="text" placeholder="Enter OTP from Email" value={otp} onChange={(e) => setOtp(e.target.value)} className={`w-full px-4 py-2.5 rounded-xl border border-blue-500 ${isDarkMode ? 'bg-[#131314]' : 'bg-white'} text-sm`} />
                )}
                {/* <button onClick={handleUpdateProfile} className="w-full py-3 bg-white text-black text-sm font-bold rounded-full mt-4 active:scale-95 transition-transform">Save Changes</button> */}
              <button 
                onClick={handleUpdateProfile} 
                className={`w-full py-3 text-sm font-bold rounded-full mt-4 active:scale-95 transition-all duration-300 border-2 shadow-lg flex items-center justify-center gap-2
                    ${isDarkMode 
                    ? 'bg-white text-black border-transparent hover:bg-transparent hover:text-white hover:border-blue-500 shadow-blue-500/10' 
                    : 'bg-[#131314] text-white border-transparent hover:bg-white hover:text-black hover:border-blue-600 shadow-gray-400'
                    }`}
                >
                Save Changes
                </button>
              </div>
            </div>

            
          )}

          {!isEditing && (
            <div className={`p-6 rounded-[32px] ${isDarkMode ? 'bg-[#1e1f20]' : 'bg-white border border-gray-200 shadow-sm'}`}>
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <CreditCard size={16} className="text-yellow-400" /> Payment History
              </h3>
              <div className="space-y-3">
                {[
                  { date: 'Feb 01, 2026', plan: 'Pro Monthly', price: '$20.00' },
                  { date: 'Jan 01, 2026', plan: 'Pro Monthly', price: '$20.00' },
                  { date: 'Dec 01, 2025', plan: 'Starter Kit', price: '$10.00' }
                ].map((pay, i) => (
                  <div key={i} className={`flex justify-between items-center p-3 rounded-2xl ${isDarkMode ? 'bg-[#131314]' : 'bg-gray-50'}`}>
                    <div>
                      <p className="text-xs font-bold">{pay.plan}</p>
                      <p className="text-[10px] text-gray-500">{pay.date}</p>
                    </div>
                    <span className="text-xs font-bold text-green-500">{pay.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;