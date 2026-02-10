import React, { useState, useRef, useEffect } from 'react';
import { 
  Plus, MessageSquare, Settings, Image as ImageIcon, 
  Mic, Send, Menu, ChevronDown, Moon, Sun, X
} from 'lucide-react';
import img from '../../assets/aistudio.png';
import { useParams, useNavigate } from 'react-router-dom';

const GeminiChat = () => {
  const { chatId } = useParams(); 
  const navigate = useNavigate();
  
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);
  const [username, setUsername] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(true);

  // --- LOGIC FIX START: Correcting User Data Retrieval ---
  useEffect(() => {
    // 1. Target the 'user' key which contains the JSON object, not the 'username' string
    const userString = localStorage.getItem('user'); 
    
    if (userString) {
      try {
        // 2. Parse the JSON string into an object
        const userData = JSON.parse(userString);
        
        // 3. Set the username from the object property
        if (userData && userData.username) {
          setUsername(userData.username);
        }
      } catch (error) {
        console.error("JSON Error:", error);
        // Fallback: If parse fails, try to use 'username' as a plain string
        const fallbackName = localStorage.getItem('username');
        if (fallbackName) setUsername(fallbackName);
      }
    }
  }, []);
  // --- LOGIC FIX END ---

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [recentChats, setRecentChats] = useState([
    { id: 'health-123', title: 'Health Consultation', messages: [
        { role: 'user', content: 'What are the symptoms of flu?' },
        { role: 'bot', content: 'Common flu symptoms include fever, cough, and fatigue.' }
    ]},
    { id: 'symptoms-456', title: 'Symptoms Analysis', messages: [
        { role: 'user', content: 'I have a headache.' },
        { role: 'bot', content: 'Headaches can be caused by dehydration or stress.' }
    ]}
  ]);

  useEffect(() => {
    if (chatId) {
      const existingChat = recentChats.find(c => c.id === chatId);
      if (existingChat) {
        setMessages(existingChat.messages);
      } else {
        setMessages([]);
      }
    } else {
      setMessages([]);
    }
  }, [chatId, recentChats]); 

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = () => {
    if (!input.trim()) return;
    let currentChatId = chatId;
    if (!currentChatId) {
      currentChatId = Math.random().toString(36).substring(2, 12);
      navigate(`/chat/${currentChatId}`);
    }
    const userMsg = { role: 'user', content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);
    
    setTimeout(() => {
      const botMsg = { 
        role: 'bot', 
        content: "I'm processing your health data using advanced RAG clinical insights to provide you with personalized wellness guidance." 
      };
      const finalMessages = [...newMessages, botMsg];
      setMessages(finalMessages);
      setIsLoading(false);

      setRecentChats(prev => {
        const exists = prev.find(c => c.id === currentChatId);
        if (exists) {
            return prev.map(c => c.id === currentChatId ? { ...c, messages: finalMessages } : c);
        } else {
            return [{ id: currentChatId, title: input.substring(0, 25), messages: finalMessages }, ...prev];
        }
      });
    }, 1500);
  };

  return (
    <div className={`flex h-[100dvh] transition-colors duration-300 ${isDarkMode ? 'bg-[#131314] text-[#e3e3e3]' : 'bg-[#f0f2f5] text-[#1f1f1f]'} font-sans overflow-hidden w-full relative`}>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        textarea:focus { outline: none !important; box-shadow: none !important; }

        @keyframes revealText {
          from { opacity: 0; transform: translateY(10px); filter: blur(5px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        .animate-reveal { animation: revealText 0.8s ease-out forwards; }

        @keyframes rotateStar {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .loading-star-container { position: relative; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; }
        .star-spinner { position: absolute; width: 100%; height: 100%; border: 2px solid transparent; border-top-color: #4285f4; border-right-color: #9b72cb; border-bottom-color: #d96570; border-radius: 50%; animation: rotateStar 1s linear infinite; }
      `}</style>
      
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside className={`fixed lg:relative z-50 h-full ${isSidebarOpen ? 'w-[280px]' : 'w-0 -translate-x-full lg:w-0'} ${isDarkMode ? 'bg-[#1e1f20]' : 'bg-white border-r border-gray-200'} transition-all duration-300 ease-in-out flex flex-col p-4 shrink-0 overflow-hidden`}>
        <div className="min-w-[248px] h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <button onClick={() => setIsSidebarOpen(false)} className={`p-3 ${isDarkMode ? 'hover:bg-[#333537]' : 'hover:bg-gray-100'} rounded-full w-fit transition-colors`}>
                <X size={24} className="lg:hidden" />
                <Menu size={24} className="hidden lg:block" />
              </button>
            </div>
            
            <button 
              onClick={() => { navigate('/chat'); if(window.innerWidth < 1024) setIsSidebarOpen(false); }} 
              className={`flex items-center gap-3 ${isDarkMode ? 'bg-[#1a1b1c] hover:bg-[#333537]' : 'bg-gray-100 hover:bg-gray-200'} px-4 py-3 rounded-full text-sm font-medium transition-colors w-fit mb-8 group`}
            >
              <Plus size={20} className="text-gray-400 group-hover:text-blue-500" />
              <span className="text-gray-400 group-hover:text-blue-500">New chat</span>
            </button>

            <div className="flex-grow space-y-2 overflow-y-auto no-scrollbar">
              <p className="px-4 text-sm font-medium mb-4">Recent</p>
              {recentChats.map((chat) => (
                <div 
                  key={chat.id} 
                  onClick={() => { navigate(`/chat/${chat.id}`); if(window.innerWidth < 1024) setIsSidebarOpen(false); }}
                  className={`flex items-center gap-3 px-4 py-2 ${chatId === chat.id ? (isDarkMode ? 'bg-[#333537]' : 'bg-gray-200') : (isDarkMode ? 'hover:bg-[#333537]' : 'hover:bg-gray-100')} rounded-full cursor-pointer transition-colors group`}
                >
                  <MessageSquare size={16} className="text-gray-400" />
                  <span className="text-sm truncate">{chat.title}</span>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-4 space-y-2 border-t border-gray-700/30">
               <button onClick={() => setIsDarkMode(!isDarkMode)} className={`flex items-center gap-3 px-4 py-3 ${isDarkMode ? 'hover:bg-[#333537]' : 'hover:bg-gray-100'} rounded-full w-full transition-colors`}>
                 {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-600" />}
                 <span className="text-sm">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
               </button>
               <button className={`flex items-center gap-3 px-4 py-3 ${isDarkMode ? 'hover:bg-[#333537]' : 'hover:bg-gray-100'} rounded-full w-full transition-colors`}>
                 <Settings size={20} className="text-gray-400" />
                 <span className="text-sm">Settings</span>
               </button>
               <div className={`mt-4 p-2 rounded-2xl ${isDarkMode ? 'bg-[#1a1b1c]' : 'bg-gray-100'}`}>
                  <div className="flex items-center gap-3 px-2 py-2">
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex-shrink-0 flex items-center justify-center text-white font-bold text-xs">
                      {username ? username[0].toUpperCase() : 'U'}
                    </div>
                    <div className="flex-grow overflow-hidden">
                      <p className="text-sm font-medium truncate">{username || 'User'}</p>
                      <p className="text-[10px] text-gray-500 truncate">Premium Member</p>
                    </div>
                  </div>
                  <button onClick={() => { localStorage.clear(); navigate('/'); }} className="w-full mt-2 py-2 text-xs font-semibold text-red-400 hover:bg-red-400/10 rounded-xl transition-colors">
                    Logout
                  </button>
               </div>
            </div>
        </div>
      </aside>

      <main className="flex-grow flex flex-col h-full overflow-hidden relative w-full">
        <header className={`flex items-center justify-between px-4 lg:px-6 py-4 shrink-0 ${isDarkMode ? 'bg-[#131314]' : 'bg-[#f0f2f5]'} z-10`}>
          <div className="flex items-center gap-2">
            {!isSidebarOpen && (
              <button onClick={() => setIsSidebarOpen(true)} className={`p-2 lg:p-3 ${isDarkMode ? 'hover:bg-[#333537]' : 'hover:bg-gray-100'} rounded-full transition-colors`}>
                <Menu size={24} />
              </button>
            )}
            <div className={`flex items-center gap-1 lg:gap-2 cursor-pointer ${isDarkMode ? 'hover:bg-[#333537]' : 'hover:bg-gray-200'} p-2 rounded-lg transition-colors`}>
              <span className="text-lg lg:text-xl font-medium">Gemini</span>
              <ChevronDown size={16} className="text-gray-400" />
            </div>
          </div>
          <div onClick={() => navigate('/profile')} className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 overflow-hidden border-2 border-[#131314]">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`} alt="user" />
          </div>
        </header>

        <div ref={scrollRef} className="flex-grow overflow-y-auto no-scrollbar px-4 pt-4 pb-32 lg:pb-40 space-y-6 lg:space-y-8">
            {messages.length === 0 ? (
              <div className="max-w-[800px] mx-auto text-center mt-12 lg:mt-20 px-4">
                 <h1 className="animate-reveal text-3xl lg:text-5xl font-medium mb-2 bg-gradient-to-r from-blue-400 via-purple-400 to-red-400 bg-clip-text text-transparent">
                   Hello, {username || 'User'}
                 </h1>
                 <p className={`animate-reveal [animation-delay:200ms] text-2xl lg:text-4xl ${isDarkMode ? 'text-[#444746]' : 'text-gray-400'} font-medium`}>How can I help you today?</p>
              </div>
            ) : (
              <div className="max-w-[800px] mx-auto w-full flex flex-col gap-6 lg:gap-10">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex gap-3 lg:gap-5 ${msg.role === 'user' ? 'flex-row-reverse self-end' : 'self-start w-full'}`}>
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-blue-600 shadow-lg' : 'bg-transparent'}`}>
                       {msg.role === 'bot' ? ( <img src={img} alt="logo" className="w-[15px] h-[15px] object-contain shrink-0" /> ) : ( <span className="text-xs font-bold w-[15px] flex justify-center shrink-0">{username ? username[0].toUpperCase() : 'U'}</span> )}
                     </div>
                     <div className={`leading-relaxed text-sm lg:text-md pt-1 whitespace-pre-wrap max-w-[85%] lg:max-w-2xl ${msg.role === 'user' ? (isDarkMode ? 'bg-[#282a2c]' : 'bg-gray-200 text-black') : (isDarkMode ? 'text-[#e3e3e3]' : 'text-gray-800')} px-4 py-3 rounded-2xl shadow-sm`}>
                       {msg.content}
                     </div>
                  </div>
                ))}
                {isLoading && (
                 <div className="flex gap-3 lg:gap-5 self-start w-full animate-pulse mt-4">
                   <div className="loading-star-container shrink-0 flex items-center justify-center relative w-8 h-8">
                     <div className="star-spinner absolute inset-0"></div>
                     <img src={img} alt="logo" className="w-4 h-4 object-contain relative z-10" />
                   </div>
                   <div className="space-y-2 w-full pt-2">
                     <div className={`h-4 ${isDarkMode ? 'bg-[#1e1f20]' : 'bg-gray-200'} rounded w-3/4`}></div>
                     <div className={`h-4 ${isDarkMode ? 'bg-[#1e1f20]' : 'bg-gray-200'} rounded w-1/2`}></div>
                   </div>
                 </div>
               )}
              </div>
            )}
        </div>

        <div className={`absolute bottom-0 left-0 right-0 ${isDarkMode ? 'bg-[#131314]' : 'bg-[#f0f2f5]'} lg:bg-transparent lg:bg-gradient-to-t lg:from-[#131314] lg:via-[#131314] lg:to-transparent pb-4 lg:pb-8 pt-2 lg:pt-10 px-2 lg:px-0 z-20`}>
          <div className="max-w-[850px] w-full mx-auto px-2 lg:px-4">
            <div className={`${isDarkMode ? 'bg-[#1e1f20] focus-within:bg-[#282a2c]' : 'bg-white focus-within:bg-gray-50'} rounded-[24px] lg:rounded-[32px] p-2 transition-all border ${isDarkMode ? 'border-transparent focus-within:border-[#3f3f46]' : 'border-gray-200 focus-within:border-blue-400'} shadow-xl`}>
              <textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                placeholder="Enter your query here..."
                className={`w-full bg-transparent border-none focus:ring-0 text-sm lg:text-base py-2 lg:py-3 px-3 lg:px-5 resize-none h-12 lg:h-16 ${isDarkMode ? 'text-[#e3e3e3]' : 'text-black'} placeholder-[#8e918f] overflow-hidden`}
              ></textarea>
              <div className="flex items-center justify-between px-2 lg:px-3 pb-1 lg:pb-2">
                <div className="flex items-center gap-1">
                  <button className={`p-2 lg:p-2.5 ${isDarkMode ? 'hover:bg-[#333537] text-[#e3e3e3]' : 'hover:bg-gray-100 text-gray-600'} rounded-full`}><Plus size={20} /></button>
                  <button className={`p-2 lg:p-2.5 ${isDarkMode ? 'hover:bg-[#333537] text-[#e3e3e3]' : 'hover:bg-gray-100 text-gray-600'} rounded-full`}><ImageIcon size={20} /></button>
                </div>
                <div className="flex items-center gap-1">
                    <button className={`p-2 lg:p-2.5 ${isDarkMode ? 'hover:bg-[#333537] text-[#e3e3e3]' : 'hover:bg-gray-100 text-gray-600'} rounded-full`}><Mic size={20} /></button>
                    {input.trim() && (
                      <button onClick={handleSend} className="p-2 lg:p-2.5 bg-blue-600 hover:bg-blue-500 rounded-full transition-all">
                         <Send size={18} className="text-white" />
                      </button>
                    )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default GeminiChat;