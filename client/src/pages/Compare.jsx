import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Spinner } from '../components/ui/Spinner';
import { analyzeProfile } from '../services/api';
import { Search, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Compare() {
  const [userA, setUserA] = useState('');
  const [userB, setUserB] = useState('');
  
  const [dataA, setDataA] = useState(null);
  const [dataB, setDataB] = useState(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCompare = async (e) => {
    e.preventDefault();
    if (!userA.trim() || !userB.trim()) return;

    setLoading(true);
    setError(null);
    setDataA(null);
    setDataB(null);

    try {
      const [resA, resB] = await Promise.all([
        analyzeProfile(userA.trim()),
        analyzeProfile(userB.trim())
      ]);
      setDataA(resA);
      setDataB(resB);
    } catch (err) {
      setError("Failed to fetch profiles for comparison. Please check the usernames.");
    } finally {
      setLoading(false);
    }
  };

  const MetricRow = ({ label, valA, valB, higherIsBetter = true }) => {
    let aWins = false;
    let bWins = false;

    if (typeof valA === 'number' && typeof valB === 'number') {
      if (valA > valB) higherIsBetter ? (aWins = true) : (bWins = true);
      else if (valB > valA) higherIsBetter ? (bWins = true) : (aWins = true);
    }

    return (
      <div className="flex items-center justify-between py-4 border-b border-border-subtle group hover:bg-surface-elevated px-4 rounded-xl transition-colors">
        <div className={`flex-1 text-center font-mono text-lg ${aWins ? 'text-accent-green font-bold' : 'text-text-primary'}`}>
          {valA}
        </div>
        <div className="flex-1 text-center font-medium text-sm text-text-secondary uppercase tracking-wider">
          {label}
        </div>
        <div className={`flex-1 text-center font-mono text-lg ${bWins ? 'text-accent-green font-bold' : 'text-text-primary'}`}>
          {valB}
        </div>
      </div>
    );
  };

  return (
    <div className="p-4 md:p-10 max-w-6xl mx-auto space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-4 mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Compare Candidates</h1>
        <p className="text-text-secondary">Evaluate two developers side-by-side to make the best hiring decision.</p>
      </div>

      <Card className="p-6">
        <form onSubmit={handleCompare} className="flex flex-col md:flex-row items-center justify-center gap-4">
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted h-4 w-4" />
            <input
              type="text"
              value={userA}
              onChange={(e) => setUserA(e.target.value)}
              placeholder="Username A"
              className="w-full bg-background border border-border rounded-xl py-3 pl-10 pr-4 text-text-primary focus:outline-none focus:border-accent-blue"
            />
          </div>
          <div className="text-text-muted font-bold px-2">VS</div>
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted h-4 w-4" />
            <input
              type="text"
              value={userB}
              onChange={(e) => setUserB(e.target.value)}
              placeholder="Username B"
              className="w-full bg-background border border-border rounded-xl py-3 pl-10 pr-4 text-text-primary focus:outline-none focus:border-accent-purple"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !userA || !userB}
            className="w-full md:w-auto bg-text-primary text-background font-semibold rounded-xl px-8 py-3 hover:bg-gray-200 transition-colors disabled:opacity-50"
          >
            {loading ? <Spinner className="text-background" /> : 'Compare'}
          </button>
        </form>
      </Card>

      {error && (
        <Card className="text-center border-accent-red/20 bg-accent-red/5 text-accent-red">
          {error}
        </Card>
      )}

      {dataA && dataB && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          
          <div className="grid grid-cols-2 gap-6">
            <Card className="text-center flex flex-col items-center bg-gradient-to-b from-surface to-background border-t-4 border-t-accent-blue">
              <img src={dataA.profile?.avatar_url} className="w-24 h-24 rounded-full border-4 border-surface shadow-lg mb-4" alt="User A" />
              <h2 className="text-2xl font-bold">{dataA.profile?.name || userA}</h2>
              <div className="text-accent-blue font-mono text-sm mb-3">@{userA}</div>
              <Badge variant="info" className="mb-4">{dataA.archetype?.type}</Badge>
            </Card>

            <Card className="text-center flex flex-col items-center bg-gradient-to-b from-surface to-background border-t-4 border-t-accent-purple">
              <img src={dataB.profile?.avatar_url} className="w-24 h-24 rounded-full border-4 border-surface shadow-lg mb-4" alt="User B" />
              <h2 className="text-2xl font-bold">{dataB.profile?.name || userB}</h2>
              <div className="text-accent-purple font-mono text-sm mb-3">@{userB}</div>
              <Badge variant="purple" className="mb-4">{dataB.archetype?.type}</Badge>
            </Card>
          </div>

          <Card className="p-0 overflow-hidden">
            <MetricRow 
              label="Hireability Score" 
              valA={dataA.hireabilityScore?.hireabilityScore} 
              valB={dataB.hireabilityScore?.hireabilityScore} 
            />
            <MetricRow 
              label="Activity Score" 
              valA={dataA.activityScore?.activityScore} 
              valB={dataB.activityScore?.activityScore} 
            />
            <MetricRow 
              label="Public Repositories" 
              valA={dataA.profile?.public_repos} 
              valB={dataB.profile?.public_repos} 
            />
            <MetricRow 
              label="Followers" 
              valA={dataA.profile?.followers} 
              valB={dataB.profile?.followers} 
            />
            <div className="flex items-center justify-between py-6 px-4">
              <div className="flex-1 text-center text-sm leading-relaxed text-text-secondary px-4 border-r border-border-subtle">
                {dataA.aiSummary}
              </div>
              <div className="flex-1 text-center font-medium text-sm text-text-primary uppercase tracking-wider px-2">
                AI Verdict
              </div>
              <div className="flex-1 text-center text-sm leading-relaxed text-text-secondary px-4 border-l border-border-subtle">
                {dataB.aiSummary}
              </div>
            </div>
          </Card>

        </motion.div>
      )}
    </div>
  );
}
