/**
 * 1. Repository Growth Timeline
 */
function calculateRepositoryGrowth(repos) {
  const byYear = {};
  repos.forEach(repo => {
    if (!repo.created_at) return;
    const year = new Date(repo.created_at).getFullYear();
    if (!byYear[year]) byYear[year] = { year, created: 0, archived: 0, growth_pct: 0 };
    byYear[year].created++;
    if (repo.archived) byYear[year].archived++;
  });

  const sortedYears = Object.values(byYear).sort((a, b) => a.year - b.year);
  for (let i = 1; i < sortedYears.length; i++) {
    const prev = sortedYears[i - 1].created;
    const curr = sortedYears[i].created;
    sortedYears[i].growth_pct = prev === 0 ? 100 : ((curr - prev) / prev) * 100;
  }

  let trend = "Stable";
  if (sortedYears.length >= 2) {
    const last = sortedYears[sortedYears.length - 1].created;
    const prev = sortedYears[sortedYears.length - 2].created;
    if (last > prev) trend = "Growing";
    if (last < prev) trend = "Declining";
  }

  return { byYear: sortedYears, trend };
}

/**
 * 2. Technology Stack Analysis
 */
function analyzeTechStack(repos) {
  const languages = {};
  repos.forEach(repo => {
    if (repo.language) {
      languages[repo.language] = (languages[repo.language] || 0) + 1;
    }
  });
  
  const sortedLangs = Object.entries(languages)
    .sort(([, a], [, b]) => b - a)
    .map(([name, count]) => ({ name, percentage: Math.round((count / repos.length) * 100) }));

  return {
    languages: sortedLangs.slice(0, 5),
    categories: {
      Frontend: sortedLangs.filter(l => ['JavaScript', 'TypeScript', 'HTML', 'CSS'].includes(l.name)),
      Backend: sortedLangs.filter(l => ['Python', 'Java', 'Go', 'Ruby', 'PHP', 'C#', 'C++'].includes(l.name)),
      Database: [],
      DevOps: []
    }
  };
}

/**
 * 3. Activity Score
 */
function calculateActivityScore(events, contributions, repos) {
  let score = Math.min((contributions?.totalCommitContributions || 0) / 10, 30) + 
              Math.min((contributions?.totalPullRequestContributions || 0) * 2, 20) + 
              Math.min((contributions?.totalIssueContributions || 0) * 2, 15);
  
  score = Math.min(Math.round(score), 100);
  
  let level = "Low Activity";
  if (score > 80) level = "Highly Active";
  else if (score > 60) level = "Active";
  else if (score > 30) level = "Moderately Active";

  return { activityScore: score, level, breakdown: { score } };
}

/**
 * 6. Top Projects
 */
function getTopProjects(repos) {
  const scored = repos.filter(r => !r.fork).map(repo => {
    const score = (repo.stargazers_count * 3) + (repo.forks_count * 2);
    return { ...repo, score };
  });
  
  return scored.sort((a, b) => b.score - a.score).slice(0, 8).map(r => ({
    name: r.name,
    stars: r.stargazers_count,
    forks: r.forks_count,
    language: r.language,
    description: r.description,
    url: r.html_url
  }));
}

/**
 * 11. Hireability Score
 */
function calculateHireabilityScore(activityScore, repoGrowth, topProjects) {
  // Simplified for now
  const baseScore = 50;
  const score = Math.min(100, Math.round(baseScore + (activityScore.activityScore * 0.3) + (topProjects.length * 2)));
  
  let recommendation = "Average Candidate";
  if (score >= 90) recommendation = "Exceptional Candidate — Immediate Interview";
  else if (score >= 75) recommendation = "Strong Candidate — Highly Recommended";
  else if (score >= 60) recommendation = "Good Candidate — Worth Interviewing";
  else if (score < 40) recommendation = "Weak Profile — Not Recommended";

  return { hireabilityScore: score, recommendation };
}

/**
 * 13. Developer Archetype
 */
function determineArchetype(techStack) {
  const frontEnd = techStack.categories.Frontend.reduce((sum, l) => sum + l.percentage, 0);
  const backEnd = techStack.categories.Backend.reduce((sum, l) => sum + l.percentage, 0);
  
  let type = "Generalist Developer";
  if (frontEnd > 60) type = "Frontend Engineer";
  else if (backEnd > 60) type = "Backend Engineer";
  else if (frontEnd > 30 && backEnd > 30) type = "Full Stack Developer";
  
  return { type, confidence: 85 };
}

module.exports = {
  calculateRepositoryGrowth,
  analyzeTechStack,
  calculateActivityScore,
  getTopProjects,
  calculateHireabilityScore,
  determineArchetype
};
