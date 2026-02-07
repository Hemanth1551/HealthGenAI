import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/landing/Home';
import LoginPage from './components/landing/Login';
import RegisterPage from './components/landing/Register';
import GeminiChat from './components/landing/gemini';

import ProfilePage from './components/landing/Profile';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* The first page users see */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Authentication pages */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* The main AI interface */}
        {/* <Route path="/chat" element={<GeminiChat />} /> */}
        <Route path="/chat" element={<GeminiChat />} />
        
        <Route path="/chat/:chatId" element={<GeminiChat />} />


        <Route path="/profile" element={<ProfilePage/>}/>

      </Routes>
    </Router>
  );
}

export default App;