import React, { useEffect } from 'react';
import { 
  Sparkles, ChevronDown, Paperclip, Framer, Globe, Zap, 
  Wand2, ArrowUp, Award, BrainCircuit, Stethoscope, 
  Activity, FileText, ShieldCheck, MessageSquare, Check,
  Twitter, Linkedin, MessageCircle, Star, Image as ImageIcon
} from 'lucide-react';

import img from '../../assets/aistudio.png'
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  // Project data for the community gri
  const projects = [
    { title: "Fever...", remixes: 28, img: "https://t4.ftcdn.net/jpg/02/95/51/51/240_F_295515132_gv62hHBccX4N69uy6SGxFEqrsRVa5Bdb.jpg" },
    { title: "Stomach Pain...", remixes: 25, img: "https://t3.ftcdn.net/jpg/17/63/06/62/240_F_1763066263_4bg0Y6LMhvEjx9nHUbsBRb2syfvdJLO2.jpg" },
    { title: "Headache...", remixes: 22, img: "https://t4.ftcdn.net/jpg/03/71/37/25/240_F_371372504_P3DhUuxathO1rjmmdA5bSsTzpWazKqPZ.jpg" },
    { title: "Hand Pain...", remixes: 22, img: "https://t4.ftcdn.net/jpg/02/43/87/85/240_F_243878575_IKsheq21MIsR2XfZNqJ4vNhbx04ZrYxz.jpg" },
    { title: "Leg pain...", remixes: 19, img: "https://t3.ftcdn.net/jpg/04/40/40/56/240_F_440405672_YwzXTgZ7edpuGUTV0W9V4d5v4tZj8muX.jpg" },
    { title: "Eye Burning...", remixes: 18, img: "https://t3.ftcdn.net/jpg/13/56/34/40/240_F_1356344085_cEDNCiFeefnsSOBDyi2ltKhafswFW97z.jpg" },
    { title: "Skin Rash...", remixes: 15, img: "https://t3.ftcdn.net/jpg/16/70/37/44/240_F_1670374465_OIrKPZubqAqcPCisw2jYsfgUeTfyl5ay.jpg" },
    { title: "Back Pain...", remixes: 12, img: "https://t3.ftcdn.net/jpg/03/12/75/26/240_F_312752687_FsYOcEJ26VD1Vqujtl28X28sCZXNiZFn.jpg" }
  ];

  return (
    <div className="bg-black text-white font-sans selection:bg-purple-500/30 min-h-screen">
      {/* Inline Styles for Animations and Custom Backgrounds */}
      <style>{`
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeInUp 0.8s ease-out forwards; }
        .bg-radial-glow {
            background: radial-gradient(circle at center, #1a1a1a 0%, #000000 80%);
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .feature-card:hover {
            background-color: #0c0c0d;
        }
      `}</style>

      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto sticky top-0 bg-black/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center">
              <img src={img} alt="logo" onClick={() => navigate('/')}/>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-6 text-gray-400 text-sm font-medium">
            <a href="#" className="hover:text-white transition">Features</a>
            <a href="#" className="hover:text-white transition">Pricing</a>
            <a href="#" className="hover:text-white transition">Docs</a>
            <a href="#" className="hover:text-white transition">Community</a>
            <div className="flex items-center gap-1 cursor-pointer hover:text-white transition">
              Resources <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <a onClick={() => navigate('/login')} className="text-sm font-medium hover:text-gray-300">Login</a>
          <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-gray-200 transition">Get Started Free</button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative flex flex-col items-center justify-center pt-24 pb-12 px-4 bg-radial-glow">
        {/* Border removed from pill badge */}
        <div className="animate-fade-in opacity-0 flex items-center gap-2 bg-gray-900/50 px-4 py-1.5 rounded-full text-xs mb-8">
          <Sparkles className="w-3 h-3 text-purple-400" />
          <span>Create and Deploy with AI</span>
        </div>
        <h1 className="animate-fade-in opacity-0 [animation-delay:200ms] text-5xl md:text-7xl font-bold text-center leading-[1.1] max-w-4xl mb-12">
          Build Your Health <br /> <span className="text-gray-400">with Simple Prompt</span>
        </h1>

        {/* Border removed from prompt container */}
        <div className="animate-fade-in opacity-0 [animation-delay:400ms] w-full max-w-3xl bg-[#121214] rounded-3xl p-6 shadow-2xl mb-20">
          <textarea 
            placeholder="Got an idea? Let's make it real - Describe what you want to build today!" 
            className="w-full bg-transparent border-none focus:ring-0 text-lg text-gray-300 placeholder-gray-600 resize-none h-24"
          ></textarea>
          <div className="flex flex-wrap items-center justify-between mt-4 border-t border-gray-800/50 pt-4 gap-4">
            <div className="flex items-center gap-4 text-gray-500">
              <button className="hover:text-white"><Paperclip className="w-5 h-5" /></button>
              <button className="hover:text-white"><Framer className="w-5 h-5" /></button>
              <div className="flex items-center gap-1 cursor-pointer hover:text-white text-sm">
                <Globe className="w-4 h-4" /> Public <ChevronDown className="w-3 h-3" />
              </div>
              <div className="flex items-center gap-1 cursor-pointer hover:text-white text-sm text-green-400">
                <Zap className="w-4 h-4" /> Chat GPT
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 bg-gray-800/50 px-3 py-1.5 rounded-full text-xs text-gray-300 cursor-pointer hover:bg-gray-800">
                <Sparkles className="w-3 h-3 text-purple-400" /> Meku Basic <ChevronDown className="w-3 h-3" />
              </div>
              <button className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition">
                <Wand2 className="w-4 h-4" />
              </button>
              <button className="p-2 bg-white text-black rounded-full hover:bg-gray-200 transition">
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Community Section */}
      <section className="max-w-7xl mx-auto px-8 py-10 animate-fade-in opacity-0 [animation-delay:500ms]">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-20">
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(u => (
                <img key={u} className="w-10 h-10 rounded-full border-2 border-black" src={`https://i.pravatar.cc/100?u=${u}`} alt="user" />
              ))}
            </div>
            <p className="text-gray-400 text-sm max-w-[200px]">Thousands of users finding instant answers and optimizing their wellness with Health AI.</p>
          </div>
          <div className="flex items-center gap-4">
            <Award className="w-12 h-12 text-gray-800" />
            {/* Border removed from Product Hunt badge */}
            <div className="bg-[#1c1c1f] rounded-xl px-6 py-3 flex items-center gap-3">
              <span className="text-orange-500 font-bold text-xl">P</span>
              <div>
                <p className="text-[10px] text-gray-500 uppercase font-bold">Product Hunt</p>
                <p className="text-sm font-semibold">#1 Product of the Day</p>
              </div>
            </div>
            <Award className="w-12 h-12 text-gray-800 scale-x-[-1]" />
          </div>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">The Scope of Diseases Covered by Health GenAI Community</h2>
          <p className="text-gray-400 text-lg max-w-4xl mx-auto">See how our community uses Health AI to gain instant medical insights and achieve their wellness goals.</p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-col md:flex-row items-center gap-4 mb-12 overflow-x-auto no-scrollbar pb-4">
          {/* Border removed from popular button */}
          <button className="flex items-center gap-2 bg-[#121214] px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition whitespace-nowrap">
            Most Popular <ChevronDown className="w-4 h-4" />
          </button>
          <div className="h-8 w-[1px] bg-gray-800 hidden md:block mx-2"></div>
          <div className="flex items-center gap-2 bg-[#1c1c1f] p-1.5 rounded-full overflow-x-auto no-scrollbar">
            {["Discover", "Dashboard", "Internal Tools", "Website", "Prototype"].map((item, idx) => (
              <button key={idx} className={`${idx === 0 ? "bg-white text-black" : "text-gray-400 hover:text-white"} px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition`}>
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((p, idx) => (
            <div key={idx} className="group cursor-pointer">
              {/* Border removed from project card img container */}
              <div className="relative aspect-video bg-gray-900 rounded-2xl overflow-hidden mb-4">
                <img src={p.img} className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" alt={p.title} />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
                  <button className="w-3/4 py-2 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition">Preview</button>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gray-700"></div>
                <span className="text-sm font-semibold truncate">{p.title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-8 py-24 border-t border-gray-900">
        <div className="text-center mb-16 animate-fade-in opacity-0">
          <h2 className="text-5xl font-bold mb-6">How It Works</h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Understanding your health is faster and easier with Health AI.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: 1, title: "Enter Your Problem", desc: "Describe your symptoms or health concerns in plain words." },
            { step: 2, title: "Select The Model", desc: "Health AI instantly analyzes your data using specialized medical models." },
            { step: 3, title: "Customize Conversation", desc: "Refine your results through interactive chat to get deeper advice." },
            { step: 4, title: "Connect AI Doctor", desc: "Download reports or share insights with medical professionals." }
          ].map((item, idx) => (
            /* Border removed from step-card */
            <div key={idx} className="step-card bg-[#0f0f10] rounded-[40px] p-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#1e1e20] flex items-center justify-center text-xl font-bold mb-8">{item.step}</div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-8 py-24 border-t border-gray-900">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 leading-tight">Our Features</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: <BrainCircuit className="w-6 h-6 text-gray-400" />, title: "Advanced RAG Agent", desc: "Answers grounded in real clinical data." },
            { icon: <Stethoscope className="w-6 h-6 text-gray-400" />, title: "24/7 AI Doctor", desc: "Instant consultations anytime, anywhere." },
            { icon: <Activity className="text-gray-400" />, title: "Predictive Analysis", desc: "Understand potential health risks early." },
            { icon: <FileText className="w-6 h-6 text-gray-400" />, title: "Smart Health Reports", desc: "Downloadable PDFs of your AI consultations." },
            { icon: <ShieldCheck className="w-6 h-6 text-gray-400" />, title: "Privacy First", desc: "Your health data is encrypted and secure." },
            { icon: <MessageSquare className="w-6 h-6 text-gray-400" />, title: "Natural Conversations", desc: "No medical jargon needed." }
          ].map((feature, idx) => (
            /* Border removed from feature-card */
            <div key={idx} className="feature-card bg-[#0f0f10] rounded-[32px] p-10 transition-all duration-300">
              <div className="w-14 h-14 bg-[#1e1e20] rounded-full flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-7xl mx-auto px-8 py-24 border-t border-gray-900">
        <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">Simple and Flexible Pricing</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
          {[
            { title: "Basic", price: "$0", desc: "For quick symptom checks.", features: ["10 AI Queries / Day", "Basic Health Tips", "Community Access"] },
            { title: "Wellness Pro", price: "$19", desc: "For deeper health tracking.", features: ["Advanced RAG Insights", "Diabetes Risk Analysis", "Unlimited Consultations"], popular: true },
            { title: "Family", price: "$49", desc: "Health for the whole home.", features: ["Up to 5 Family Members", "Priority RAG Access", "Monthly Medical Summaries"] }
          ].map((plan, idx) => (
            /* Main outer borders on pricing cards removed unless it is the popular one */
            <div key={idx} className={`${plan.popular ? "bg-[#121214] border-2 border-purple-500 scale-105 shadow-2xl" : "bg-[#0f0f10]"} rounded-[40px] p-10 flex flex-col relative`}>
              {plan.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-500 text-white px-4 py-1 rounded-full text-xs font-bold">MOST POPULAR</div>}
              <h3 className="text-2xl font-bold mb-2">{plan.title}</h3>
              <p className="text-gray-500 text-sm mb-6">{plan.desc}</p>
              <div className="text-4xl font-bold mb-8">{plan.price} <span className="text-sm font-normal text-gray-500">/mo</span></div>
              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-400">
                    <Check className={`w-4 h-4 ${plan.popular ? "text-purple-500" : "text-green-500"}`} /> {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-full border font-bold transition ${plan.popular ? "bg-white text-black hover:bg-gray-200" : "border-gray-700 hover:bg-white hover:text-black"}`}>
                {plan.title === "Family" ? "Contact Us" : "Start Now"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-8 py-24 border-t border-gray-900 animate-fade-in opacity-0 [animation-delay:600ms]">
          <h2 className="text-5xl font-bold mb-16 text-center">What Our Users Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Anjali R.", role: "Wellness Enthusiast", seed: "Anjali" },
              { name: "Dr. Karthik", role: "Medical Consultant", seed: "DrKarthik" },
              { name: "Suresh Kumar", role: "Chronic Care Patient", seed: "Suresh" }
            ].map((user, idx) => (
              /* Border removed from testimonial cards */
              <div key={idx} className="bg-[#121214] rounded-[32px] p-8 transition-all duration-300">
                <div className="flex items-center gap-4 mb-8">
                  <img className="w-12 h-12 rounded-full" src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.seed}`} alt={user.name} />
                  <div>
                    <h4 className="font-bold text-lg">{user.name}</h4>
                    <p className="text-gray-500 text-sm">{user.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  "Health AI has completely transformed my approach to wellness. The RAG agent provides a detailed breakdown based on clinical data."
                </p>
              </div>
            ))}
          </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-900 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-5 gap-12 mb-20 text-gray-500 text-sm">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <img src={img} className="w-8 h-8" alt="logo" onClick={() => navigate('/')}/>
              <span className="text-2xl font-bold text-white">Health GenAI</span>
            </div>
            <p className="leading-relaxed mb-8">Your GenAI Partner for Smart Medical Insights and Wellness.</p>
            <div className="flex gap-4">
              <Twitter className="w-5 h-5 cursor-pointer hover:text-white" />
              <Linkedin className="w-5 h-5 cursor-pointer hover:text-white" />
              <MessageCircle className="w-5 h-5 cursor-pointer hover:text-white" />
            </div>
          </div>
          {/* Footer Link Columns */}
          {[
            { title: "Medical Tools", links: ["Symptom Checker", "Diabetes Predictor", "RAG Health Search"] },
            { title: "Resources", links: ["Medical Disclaimer", "Privacy Policy", "FAQ"] },
            { title: "Community", links: ["User Stories", "Support Center", "Health Blog"] },
            { title: "Use Cases", links: ["Personal Wellness", "Clinic Integration", "Patient Monitoring"] }
          ].map((col, i) => (
            <div key={i}>
              <h4 className="font-bold mb-6 text-white text-xs uppercase tracking-widest">{col.title}</h4>
              <ul className="space-y-4">
                {col.links.map((l, j) => <li key={j}><a href="#" className="hover:text-white transition">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center pt-10 border-t border-gray-900/50">
          <p className="text-gray-600 text-xs">© 2026 HealthAI - Advanced Medical Insights Powered by RAG.</p>
          <div className="text-gray-600 text-xs">Developed by <span className="text-white font-bold">D. Hemanth</span></div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;