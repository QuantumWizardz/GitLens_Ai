import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Code2, Cpu, LineChart, Target, Users, Zap } from 'lucide-react';
import { Card } from '../components/ui/Card';

export default function Home() {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (username.trim()) {
      navigate(`/analyze/${username.trim()}`);
    }
  };

  const features = [
    { icon: <Target size={24} />, title: "Hireability Score", desc: "Instant evaluation based on 21 data points." },
    { icon: <Code2 size={24} />, title: "Tech Stack Analysis", desc: "Deep dive into languages and frameworks." },
    { icon: <Cpu size={24} />, title: "AI Summary", desc: "GPT-powered professional developer summary." },
    { icon: <Zap size={24} />, title: "Job Match Engine", desc: "Match candidates against specific job requirements." },
    { icon: <Users size={24} />, title: "Team Analysis", desc: "Evaluate collaboration and team contribution." },
    { icon: <LineChart size={24} />, title: "Career Prediction", desc: "Predict future growth based on tech evolution." },
  ];

  return (
    <div className="py-16 px-4 md:px-10 flex flex-col items-center min-h-[calc(100vh-80px)] justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl text-center space-y-6 mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          GitLens <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple">Ai</span>
        </h1>
        <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto">
          Analyze any GitHub profile in seconds. Make better hiring decisions.
        </p>
        
        <form onSubmit={handleSearch} className="relative max-w-xl mx-auto mt-8">
          <div className="relative flex items-center shadow-2xl shadow-accent-blue/10 rounded-full">
            <Search className="absolute left-6 text-text-muted h-6 w-6" />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter GitHub username..."
              className="w-full bg-surface-elevated border border-border rounded-full py-5 pl-16 pr-8 text-lg text-text-primary focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all"
            />
            <button
              type="submit"
              className="absolute right-3 bg-accent-blue text-white px-6 py-2.5 rounded-full hover:bg-blue-600 transition-colors font-medium"
            >
              Analyze
            </button>
          </div>
        </form>
        <p className="text-sm text-text-muted mt-6">10,000+ profiles analyzed · 50,000+ repos scanned</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        {features.map((f, i) => (
          <Card key={i} index={i + 2} className="flex flex-col items-center text-center space-y-4 pt-8 pb-8">
            <div className="p-4 bg-surface-elevated rounded-2xl text-accent-blue">
              {f.icon}
            </div>
            <h3 className="font-semibold text-lg">{f.title}</h3>
            <p className="text-text-secondary text-sm leading-relaxed">{f.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
