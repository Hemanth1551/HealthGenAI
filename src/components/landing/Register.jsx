import React, { useState } from 'react';
import { Eye, ArrowUp, LayoutTemplate } from 'lucide-react';
import img from '../../assets/aistudio.png'
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';


const RegisterPage = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);

    // --- API INTEGRATION STATES ---
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [loading, setLoading] = useState(false);

    // --- API CALLING FUNCTION ---
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    const userData = {
      username: username,
      email: email,
      password: password,
      phone: phone
    };

    try {
      const response = await fetch('https://gen-ai-backend-xi.vercel.app/api/register/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (response.ok) {

        toast.success("Registration Successful!");
        
        setTimeout(() => {
            navigate('/login');
        }, 1500);
      } else {
        toast.error(data.error || "Registration Failed");
      }
    } catch (error) {
      console.error("Error:", error);
      // alert("Backend server is not running");
      toast.error("Backend server is not running");

    } finally {
      setLoading(false);
    }
  };
  

  return (
    <div className="bg-[#0a0a0b] text-white font-sans min-h-screen flex items-center justify-center p-4 w-full">
      <Toaster position="top-center" reverseOrder={true} />
      {/* Animation & Custom Gradient Styles */}
      <style>{`
        @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
        .animate-login { animation: fadeIn 0.5s ease-out forwards; }
        
        .bg-login-gradient {
            background: radial-gradient(circle at center, #1e1e2d 0%, #000000 100%);
        }
      `}</style>

      <div className="w-full max-w-5xl bg-[#0f0f10] border border-gray-800 rounded-[32px] overflow-hidden flex flex-col md:flex-row shadow-2xl animate-login">
        
        {/* Left Side: Form */}
        <div className="w-full md:w-1/2 p-10 lg:p-16 flex flex-col justify-center">
          
          {/* Logo Section */}
          <div className="flex items-center gap-2 mb-10">
            <div className="w-8 h-8 bg-gradient-to-br rounded-lg flex items-center justify-center">
              <img src={img} alt="logo" className="w-full h-full object-contain" onClick={() => navigate('/')}/>
            </div>
            <span className="text-2xl font-bold tracking-tight">Health GenAI</span>
          </div>

          <h1 className="text-3xl font-bold mb-8">Login to your account</h1>

          {/* Social Login */}
          <div className="space-y-3 mb-8">
            <button className="w-full bg-[#1c1c1f] border border-gray-800 py-3 rounded-full flex items-center justify-center gap-3 hover:bg-[#252529] transition-colors">
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
              <span className="text-sm font-medium">Login with Google</span>
            </button>
          </div>

          {/* Divider */}
          <div className="relative flex py-4 items-center mb-6">
            <div className="flex-grow border-t border-gray-800"></div>
            <span className="flex-shrink mx-4 text-gray-600 text-xs font-bold">OR</span>
            <div className="flex-grow border-t border-gray-800"></div>
          </div>

          {/* Login Form */}
          <form className="space-y-6" onSubmit={handleRegister}>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">User Name</label>
              <input 
                placeholder="Enter your name" 
                type="text" 
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#161618] border border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500/50 transition-all placeholder-gray-600" 
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Phone number</label>
              <input 
                placeholder="Enter your number" 
                type="text" 
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#161618] border border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500/50 transition-all placeholder-gray-600" 
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Email address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email" 
                className="w-full bg-[#161618] border border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500/50 transition-all placeholder-gray-600" 
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Enter your password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#161618] border border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500/50 transition-all placeholder-gray-600" 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-800 bg-[#161618] accent-purple-500" />
                <span className="text-xs text-gray-400 group-hover:text-gray-200 transition-colors">Remember me</span>
              </label>
              <a href="#" className="text-xs text-gray-500 hover:text-white transition-colors underline decoration-gray-700 underline-offset-4">Forgot your password?</a>
            </div> */}

            <button type="submit" disabled={loading} className="w-full bg-white text-black py-4 rounded-full font-bold hover:bg-gray-200 transition-colors mt-4">
              {loading ? "Registering..." : "Register"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-10">
            have an account? <a onClick={() => navigate('/login')} className="text-white font-semibold hover:underline decoration-purple-500 decoration-2 underline-offset-4">Login Here</a>
          </p>
        </div>

        {/* Right Side: Decorative/Preview */}
        <div className="hidden md:flex w-1/2 p-6 bg-login-gradient relative">
          <div className="w-full h-full border border-gray-800 rounded-[24px] relative overflow-hidden flex flex-col justify-end p-8">
            
            {/* SVG Background Pattern */}
            <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
              <svg width="400" height="400" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <path d="M100 0 C100 50 150 100 200 100 C150 100 100 150 100 200 C100 150 50 100 0 100 C50 100 100 50 100 0" fill="none" stroke="white" strokeWidth="0.5"/>
              </svg>
            </div>

            {/* AI Input Mockup */}
            <div className="bg-[#121214]/80 backdrop-blur-md border border-gray-800 rounded-full px-6 py-3 flex items-center justify-between w-full relative z-10">
              <span className="text-sm text-gray-400">Ask Meku to improve |</span>
              <button className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center">
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;