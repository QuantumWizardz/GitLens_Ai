import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { analyzeProfile, saveCandidate } from '../services/api';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Spinner } from '../components/ui/Spinner';
import { Cpu, Bookmark, Check } from 'lucide-react';
import { useAuth } from '../store/useAuth';
import { GitHubCalendar } from 'react-github-calendar';

export default function Analyze() {
  const { username } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        setSaved(false);
        const res = await analyzeProfile(username);
        setData(res);
      } catch (err) {
        setError(err.response?.data?.error || "Failed to analyze profile.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [username]);

  const handleSave = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }
    try {
      setSaving(true);
      await saveCandidate(username, [data.archetype?.type || 'Developer']);
      setSaved(true);
    } catch (err) {
      console.error("Failed to save candidate:", err);
      alert("Failed to save candidate.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 max-w-7xl mx-auto space-y-6">
        <div className="h-40 shimmer rounded-3xl w-full"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="h-32 shimmer rounded-3xl col-span-1"></div>
          <div className="h-32 shimmer rounded-3xl col-span-1"></div>
          <div className="h-32 shimmer rounded-3xl col-span-1"></div>
          <div className="h-32 shimmer rounded-3xl col-span-1"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-80 shimmer rounded-3xl"></div>
          <div className="h-80 shimmer rounded-3xl"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 max-w-3xl mx-auto mt-20 text-center">
        <Card>
          <h2 className="text-2xl text-accent-red mb-4 font-bold">Analysis Failed</h2>
          <p className="text-text-secondary">{error}</p>
        </Card>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="p-4 md:p-10 max-w-7xl mx-auto space-y-6">
      {/* Profile Hero */}
      <Card index={0} className="flex flex-col md:flex-row items-center gap-8 bg-gradient-to-br from-surface to-surface-elevated">
        <img src={data.profile?.avatar_url} alt="Avatar" className="w-32 h-32 rounded-full border-4 border-border shadow-lg" />
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl font-bold tracking-tight">{data.profile?.name || username}</h1>
          <p className="text-text-secondary mb-4 mt-1">{data.profile?.bio || 'No bio provided.'}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-2">
            <Badge variant="info">{data.archetype?.type}</Badge>
            <Badge variant="success">Hireability: {data.hireabilityScore?.hireabilityScore}/100</Badge>
            <Badge variant="purple">{data.activityScore?.level}</Badge>
          </div>
        </div>
        <div className="text-center bg-background rounded-2xl p-6 border border-border shadow-inner min-w-[160px] flex flex-col items-center justify-center">
          <div className="text-5xl font-black text-accent-green mb-1">{data.hireabilityScore?.hireabilityScore}</div>
          <div className="text-xs text-text-muted uppercase tracking-wider font-bold mb-4">Score</div>
          
          <button 
            disabled 
            className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl font-semibold bg-surface-elevated text-text-muted cursor-not-allowed border border-border"
          >
            <Bookmark className="w-4 h-4" />
            Save (Coming Soon)
          </button>
        </div>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        <Card index={1} className="text-center">
          <div className="text-sm text-text-muted mb-2 font-medium">Activity Score</div>
          <div className="text-4xl font-mono text-accent-blue font-semibold">{data.activityScore?.activityScore}</div>
        </Card>
        <Card index={2} className="text-center">
          <div className="text-sm text-text-muted mb-2 font-medium">Total Commits</div>
          <div className="text-4xl font-mono text-accent-green font-semibold">{data.totalCommits || 0}</div>
        </Card>
        <Card index={3} className="text-center">
          <div className="text-sm text-text-muted mb-2 font-medium">Public Repos</div>
          <div className="text-4xl font-mono text-accent-yellow font-semibold">{data.profile?.public_repos}</div>
        </Card>
        <Card index={4} className="text-center">
          <div className="text-sm text-text-muted mb-2 font-medium">Followers</div>
          <div className="text-4xl font-mono text-text-primary font-semibold">{data.profile?.followers}</div>
        </Card>
        <Card index={5} className="text-center">
          <div className="text-sm text-text-muted mb-2 font-medium">Growth Trend</div>
          <div className="text-2xl font-medium text-accent-purple mt-2">{data.repositoryGrowth?.trend}</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card index={5}>
          <h3 className="text-lg font-semibold mb-6 border-b border-border-subtle pb-3">Tech Stack Analysis</h3>
          <div className="space-y-4">
            {data.techStack?.languages?.map(lang => (
              <div key={lang.name} className="flex justify-between items-center group">
                <span className="text-text-primary font-medium w-24 truncate">{lang.name}</span>
                <div className="flex-1 mx-4 bg-background h-2.5 rounded-full overflow-hidden">
                  <div className="bg-accent-blue h-full rounded-full transition-all duration-1000" style={{ width: `${lang.percentage}%` }}></div>
                </div>
                <span className="font-mono text-sm w-10 text-right text-text-secondary">{lang.percentage}%</span>
              </div>
            ))}
            {(!data.techStack?.languages || data.techStack.languages.length === 0) && (
              <p className="text-text-muted text-sm">No significant language data found.</p>
            )}
          </div>
        </Card>
        
        <Card index={6} className="relative overflow-hidden group">
          <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
            <Cpu size={180} />
          </div>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent font-bold">AI Analysis Summary</span>
            <Badge variant="purple" className="text-[10px]">GPT-3.5</Badge>
          </h3>
          <p className="text-text-primary leading-relaxed relative z-10 text-base/7">
            {data.aiSummary}
          </p>
        </Card>
      </div>

      <Card index={8} className="overflow-x-auto">
        <h3 className="text-lg font-semibold mb-6 border-b border-border-subtle pb-3">Activity Graph (Last 365 Days)</h3>
        <div className="flex justify-center p-4 bg-background rounded-2xl border border-border-subtle min-w-max">
          <GitHubCalendar 
            username={username} 
            colorScheme="dark"
            theme={{
              dark: ['#1e1e24', '#0e4429', '#006d32', '#26a641', '#39d353']
            }}
          />
        </div>
      </Card>

      <Card index={7}>
        <h3 className="text-lg font-semibold mb-6 border-b border-border-subtle pb-3">Top Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {data.topProjects?.slice(0, 4).map((repo, i) => (
            <div key={i} className="p-5 bg-background border border-border-subtle rounded-2xl hover:border-border transition-colors group">
              <a href={repo.url} target="_blank" rel="noreferrer" className="font-semibold text-lg text-accent-blue group-hover:text-blue-400 transition-colors block mb-2">{repo.name}</a>
              <p className="text-sm text-text-secondary mb-4 line-clamp-2 leading-relaxed">{repo.description || 'No description provided.'}</p>
              <div className="flex items-center gap-4 text-xs font-mono text-text-muted bg-surface p-2 rounded-lg inline-flex">
                {repo.language && <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-accent-yellow"></div>{repo.language}</span>}
                <span className="flex items-center gap-1">★ {repo.stars}</span>
                <span className="flex items-center gap-1">⑂ {repo.forks}</span>
              </div>
            </div>
          ))}
          {(!data.topProjects || data.topProjects.length === 0) && (
            <p className="text-text-muted text-sm col-span-2">No projects found.</p>
          )}
        </div>
      </Card>
    </div>
  );
}
