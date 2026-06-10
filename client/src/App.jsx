import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home';
import Analyze from './pages/Analyze';
import Compare from './pages/Compare';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Profile from './pages/Profile';

import { Navbar } from './components/layout/Navbar';

function App() {
  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col">
      <Navbar />
      <main className="flex-1 w-full max-w-[1400px] mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/analyze/:username" element={<Analyze />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/auth" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
      <Toaster position="bottom-right" toastOptions={{
        style: {
          background: '#18181B',
          color: '#FAFAFA',
          border: '1px solid #27272A',
        }
      }} />
    </div>
  );
}

export default App;
