const supabase = require('../config/supabase');

async function getSavedCandidates(req, res) {
  try {
    if (!supabase) return res.json([]);
    const { data, error } = await supabase
      .from('saved_candidates')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    // Enhance with analysis data if available
    const usernames = data.map(c => c.github_username);
    if (usernames.length > 0) {
      const { data: analyses } = await supabase
        .from('analyses')
        .select('github_username, hireability_score, archetype')
        .in('github_username', usernames);
      
      const analysisMap = (analyses || []).reduce((acc, curr) => {
        acc[curr.github_username] = curr;
        return acc;
      }, {});

      const enriched = data.map(c => ({
        ...c,
        score: analysisMap[c.github_username]?.hireability_score || 0,
        role: analysisMap[c.github_username]?.archetype || 'Developer'
      }));
      return res.json(enriched);
    }
    
    res.json(data);
  } catch (error) {
    console.error("Error fetching saved candidates:", error);
    res.status(500).json({ error: "Failed to fetch candidates" });
  }
}

async function saveCandidate(req, res) {
  const { github_username, notes, tags } = req.body;
  
  if (!github_username) {
    return res.status(400).json({ error: "github_username is required" });
  }

  try {
    if (!supabase) return res.status(503).json({ error: "Database not configured" });

    const { data, error } = await supabase
      .from('saved_candidates')
      .insert({
        github_username,
        notes,
        tags: tags || []
      })
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error) {
    console.error("Error saving candidate:", error);
    res.status(500).json({ error: "Failed to save candidate" });
  }
}

async function removeCandidate(req, res) {
  const { username } = req.params;
  
  try {
    if (!supabase) return res.status(503).json({ error: "Database not configured" });

    const { error } = await supabase
      .from('saved_candidates')
      .delete()
      .eq('github_username', username);

    if (error) throw error;
    res.json({ success: true });
  } catch (error) {
    console.error("Error removing candidate:", error);
    res.status(500).json({ error: "Failed to remove candidate" });
  }
}

module.exports = {
  getSavedCandidates,
  saveCandidate,
  removeCandidate
};
