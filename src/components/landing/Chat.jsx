import React, { useState } from 'react';
import { 
  Paperclip, 
  Mic, 
  Send, 
  LayoutTemplate, 
  User, 
  Bot, 
  MoreVertical, 
  PlusCircle,
  Settings,
  LogOut,
  Menu
} from 'lucide-react';
import myLogo from '../../assets/aistudio.png';

const HealthChat = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am your Health AI assistant. How can I help you with your wellness goals today?' }
  ]);

  const handleSend = () => {
    if (!input.trim()) return;
    // Add user message
    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput("");
    
    // Simulate AI response
    setTimeout(() => {
      setMessages([...newMessages, { 
        role: 'assistant', 
        content: 'I am analyzing your query using our RAG medical database. Please note that this is an AI insight and not a clinical diagnosis.' 
      }]);
    }, 1000);
  };

  return (
    <div className="flex h-screen bg-[#0a0a0b] text-white font-sans overflow-hidden">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-64 bg-[#0f0f10] border-r border-[#3f3f46]/30 flex-col">
        <div className="p-6 flex items-center gap-2 border-b border-[#3f3f46]/20">
          <img src={myLogo} alt="logo" className="w-8 h-8 object-contain" />
          <span className="font-bold text-lg">Health AI</span>
        </div>
        
        <div className="p-4 flex-grow overflow-y-auto no-scrollbar">
          <button className="w-full flex items-center gap-2 bg-[#1c1c1f] hover:bg-[#252529] transition p-3 rounded-xl text-sm font-medium mb-6">
            <PlusCircle size={18} /> New Consultation
          </button>
          
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2 px-2">Recent Chats</p>
            {['Fatigue Analysis', 'Diet Plan Feb', 'Diabetes Risk Check'].map((chat, i) => (
              <button key={i} className="w-full text-left p-2 rounded-lg hover:bg-[#1c1c1f] text-sm text-gray-400 truncate">
                {chat}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-[#3f3f46]/20 space-y-2">
          <button className="w-full flex items-center gap-3 p-2 text-gray-400 hover:text-white transition text-sm">
            <Settings size={18} /> Settings
          </button>
          <button className="w-full flex items-center gap-3 p-2 text-red-400 hover:text-red-300 transition text-sm">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-grow flex flex-col relative h-full">
        
        {/* Header */}
        <header className="h-16 border-b border-[#3f3f46]/30 bg-[#0a0a0b]/80 backdrop-blur-md flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-3">
            <div className="md:hidden"><Menu size={24} /></div>
            <div className="flex flex-col">
              <span className="font-bold text-sm">General Health AI</span>
              <span className="text-[10px] text-green-500 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> Active RAG Session
              </span>
            </div>
          </div>
          <button className="text-gray-400 hover:text-white"><MoreVertical size={20} /></button>
        </header>

        {/* Messages */}
        <div className="flex-grow overflow-y-auto p-6 space-y-8 no-scrollbar pb-32">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-4 max-w-3xl mx-auto ${msg.role === 'user' ? 'justify-end' : ''}`}>
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-lg bg-purple-600/20 border border-purple-500/30 flex items-center justify-center shrink-0">
                  <Bot size={18} className="text-purple-400" />
                </div>
              )}
              
              <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user' 
                ? 'bg-[#1c1c1f] border border-[#3f3f46]/30 text-gray-100' 
                : 'text-gray-300'
              }`}>
                {msg.content}
              </div>

              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center shrink-0">
                  <User size={18} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Chat Input Area (Matches your 1st image style) */}
        <div className="absolute bottom-8 left-0 right-0 px-4 md:px-0">
          <div className="max-w-3xl mx-auto bg-[#121214] border border-[#3f3f46]/50 rounded-2xl shadow-2xl p-2 transition-all focus-within:border-purple-500/50">
            <textarea 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Health AI anything about your wellness..."
              className="w-full bg-transparent border-none focus:ring-0 text-sm text-gray-200 placeholder-gray-600 resize-none h-14 p-3"
            ></textarea>
            
            <div className="flex items-center justify-between px-2 pb-2">
              <div className="flex items-center gap-3 text-gray-500">
                <button className="hover:text-white transition"><Paperclip size={18} /></button>
                <button className="hover:text-white transition"><Mic size={18} /></button>
                <div className="h-4 w-[1px] bg-[#3f3f46]/50 mx-1"></div>
                <span className="text-[10px] uppercase font-bold tracking-tighter text-gray-600">Model: GPT-4o</span>
              </div>
              
              <button 
                onClick={handleSend}
                className="bg-white text-black p-2 rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
          <p className="text-center text-[10px] text-gray-600 mt-3">Health AI can make mistakes. Verify important medical information.</p>
        </div>
      </main>
    </div>
  );
};

export default HealthChat;