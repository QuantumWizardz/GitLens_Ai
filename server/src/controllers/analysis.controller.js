const githubService = require('../services/github.service');
const scoringService = require('../services/scoring.service');
const aiService = require('../services/ai.service');
const supabase = require('../config/supabase');

async function getFullAnalysis(req, res) {
  const { username } = req.body;
  if (!username) {
    return res.status(400).json({ error: "Username is required" });
  }

  try {
    // 0. Check Database Cache
    if (supabase) {
      const { data: cached } = await supabase
        .from('analyses')
        .select('*')
        .eq('github_username', username)
        .gt('expires_at', new Date().toISOString())
        .order('created_at', { ascending: false })
        .limit(1)
        .single();
        
      if (cached) {
        return res.json({ ...cached.analysis_data, metadata: { analyzedAt: cached.created_at, cacheHit: true } });
      }
    }

    // 1. Fetch all data in parallel
    const [profile, repos, events, contributions] = await Promise.all([
      githubService.fetchProfile(username),
      githubService.fetchAllRepositories(username),
      githubService.fetchRecentEvents(username),
      githubService.fetchContributions(username),
    ]);

    // 2. Compute scores
    const repositoryGrowth = scoringService.calculateRepositoryGrowth(repos);
    const techStack = scoringService.analyzeTechStack(repos);
    const activityScore = scoringService.calculateActivityScore(events, contributions, repos);
    const topProjects = scoringService.getTopProjects(repos);
    const hireabilityScore = scoringService.calculateHireabilityScore(activityScore, repositoryGrowth, topProjects);
    const archetype = scoringService.determineArchetype(techStack);

    const analysisData = {
      profile,
      repositoryGrowth,
      techStack,
      activityScore,
      topProjects,
      hireabilityScore,
      archetype,
      totalCommits: contributions?.totalCommitContributions || 0,
      metadata: { analyzedAt: new Date().toISOString(), cacheHit: false }
    };

    // 3. Generate AI summary
    const aiSummary = await aiService.generateSummary(analysisData);
    analysisData.aiSummary = aiSummary;

    // 4. Save to Cache
    if (supabase) {
      const expiresAt = new Date();
      expiresAt.setHours(expiresAt.getHours() + 6); // 6 hours TTL
      
      await supabase.from('analyses').insert({
        github_username: username,
        analysis_data: analysisData,
        hireability_score: hireabilityScore.hireabilityScore,
        archetype: archetype.type,
        expires_at: expiresAt.toISOString(),
      });
    }

    res.json(analysisData);
  } catch (error) {
    console.error("Analysis Controller Error:", error);
    res.status(500).json({ error: "Failed to analyze profile. Ensure the GitHub username exists and tokens are valid." });
  }
}

module.exports = {
  getFullAnalysis
};
