import React, { useEffect, useState } from 'react';
import { useAuth } from '../store/useAuth';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Users, Star, Activity, UserPlus, FileText, Zap } from 'lucide-react';
import { getSavedCandidates } from '../services/api';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    } else if (user) {
      getSavedCandidates().then(setCandidates).catch(console.error);
    }
  }, [user, loading, navigate]);

  const handleExport = () => {
    if (candidates.length === 0) return;
    const headers = ['Username', 'Role', 'Score', 'Tags'];
    const csvContent = [
      headers.join(','),
      ...candidates.map(c => [
        c.github_username,
        `"${c.role || 'Developer'}"`,
        c.score || 0,
        `"${(c.tags || []).join(', ')}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'saved_candidates.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading || !user) return <div className="p-10 text-center text-text-muted">Loading dashboard...</div>;

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 md:p-10 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">GitLens Ai</h1>
          <p className="text-text-secondary mt-1">Manage candidates, analyze talent, and track your hiring pipeline.</p>
        </div>
        <div className="flex gap-3">
          <button disabled className="px-5 py-2.5 bg-surface-elevated border border-border rounded-xl font-medium text-text-muted cursor-not-allowed text-sm">
            Export Report (Coming Soon)
          </button>
          <button onClick={() => navigate('/')} className="px-5 py-2.5 bg-accent-blue text-white rounded-xl font-medium hover:bg-blue-600 transition-colors flex items-center gap-2 text-sm shadow-lg shadow-accent-blue/20">
            <UserPlus size={18} />
            New Analysis
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="flex items-center gap-5">
          <div className="p-3.5 bg-accent-blue/10 text-accent-blue rounded-2xl"><Users size={28} /></div>
          <div>
            <div className="text-sm text-text-muted font-medium mb-1">Total Analyzed</div>
            <div className="text-3xl font-bold text-text-primary">142</div>
          </div>
        </Card>
        <Card className="flex items-center gap-5">
          <div className="p-3.5 bg-accent-green/10 text-accent-green rounded-2xl"><Star size={28} /></div>
          <div>
            <div className="text-sm text-text-muted font-medium mb-1">Shortlisted</div>
            <div className="text-3xl font-bold text-text-primary">28</div>
          </div>
        </Card>
        <Card className="flex items-center gap-5">
          <div className="p-3.5 bg-accent-purple/10 text-accent-purple rounded-2xl"><Activity size={28} /></div>
          <div>
            <div className="text-sm text-text-muted font-medium mb-1">Avg Hireability</div>
            <div className="text-3xl font-bold text-text-primary">76<span className="text-base text-text-muted font-normal">/100</span></div>
          </div>
        </Card>
        <Card className="flex items-center gap-5">
          <div className="p-3.5 bg-accent-yellow/10 text-accent-yellow rounded-2xl"><FileText size={28} /></div>
          <div>
            <div className="text-sm text-text-muted font-medium mb-1">Interviews</div>
            <div className="text-3xl font-bold text-text-primary">12</div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <div className="flex justify-between items-center mb-6 border-b border-border-subtle pb-4">
            <h3 className="text-xl font-semibold">Recently Saved Candidates</h3>
            <button className="text-sm text-accent-blue hover:underline">View All</button>
          </div>
          
          <div className="space-y-3">
            {candidates.map((c, i) => (
              <div key={c.id || i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl hover:bg-surface-elevated border border-transparent hover:border-border transition-colors cursor-pointer group" onClick={() => navigate(`/analyze/${c.github_username}`)}>
                <div className="flex items-center gap-4 mb-3 sm:mb-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-surface-elevated to-border flex items-center justify-center font-bold text-text-secondary text-lg group-hover:text-text-primary transition-colors uppercase">
                    {c.github_username.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-text-primary text-lg">@{c.github_username}</div>
                    <div className="text-sm text-text-secondary mt-0.5">{c.role || 'Developer'}</div>
                  </div>
                </div>
                <div className="flex items-center gap-6 justify-between sm:justify-end w-full sm:w-auto">
                  <div className="flex gap-2">
                    {c.tags?.map(t => <Badge key={t} variant="info">{t}</Badge>)}
                  </div>
                  <div className="text-right bg-background px-4 py-2 rounded-xl border border-border group-hover:border-accent-green/30 transition-colors">
                    <div className="font-bold text-accent-green text-lg">{c.score || '--'}</div>
                  </div>
                </div>
              </div>
            ))}
            {candidates.length === 0 && (
              <div className="text-center p-8 text-text-muted">
                No saved candidates yet. Analyze a profile to save them here!
              </div>
            )}
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-semibold mb-6 border-b border-border-subtle pb-3">Top Talent Pools</h3>
            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-text-secondary font-medium">Frontend Engineers</span>
                  <span className="font-bold">64%</span>
                </div>
                <div className="w-full bg-background h-2.5 rounded-full overflow-hidden">
                  <div className="bg-accent-blue h-full rounded-full" style={{ width: '64%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-text-secondary font-medium">Backend Engineers</span>
                  <span className="font-bold">22%</span>
                </div>
                <div className="w-full bg-background h-2.5 rounded-full overflow-hidden">
                  <div className="bg-accent-green h-full rounded-full" style={{ width: '22%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-text-secondary font-medium">DevOps / Cloud</span>
                  <span className="font-bold">14%</span>
                </div>
                <div className="w-full bg-background h-2.5 rounded-full overflow-hidden">
                  <div className="bg-accent-purple h-full rounded-full" style={{ width: '14%' }}></div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-accent-purple/5 to-surface border-accent-purple/20">
            <h3 className="text-xl font-bold mb-2 flex items-center gap-2 text-accent-purple">
              <Zap size={20} className="text-accent-yellow fill-accent-yellow" />
              Job Match Engine
            </h3>
            <p className="text-sm text-text-secondary mb-6 leading-relaxed">Input your open requisition requirements to automatically scan your saved candidates for the best fit.</p>
            <button disabled className="w-full py-3 bg-surface border border-border rounded-xl font-semibold text-text-muted cursor-not-allowed">
              Coming Soon
            </button>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
