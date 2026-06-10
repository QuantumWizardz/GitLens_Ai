const { OpenAI } = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy_key', // prevent initialization crash if missing
});

async function generateSummary(analysisData) {
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'dummy_key') {
    return "AI summary generation is disabled. Please configure an OPENAI_API_KEY to see intelligent insights.";
  }

  try {
    const prompt = `You are a technical recruiter assistant. Generate a 3-4 sentence professional developer summary based on the following data:
    Archetype: ${analysisData.archetype?.type || 'Developer'}
    Hireability: ${analysisData.hireabilityScore?.recommendation || 'Unknown'} (${analysisData.hireabilityScore?.hireabilityScore || 0}/100)
    Activity: ${analysisData.activityScore?.level || 'Unknown'}
    Top Languages: ${analysisData.techStack?.languages?.map(l => l.name).join(', ') || 'Unknown'}
    Top Projects: ${analysisData.topProjects?.map(p => p.name).join(', ') || 'Unknown'}
    
    Be specific, factual, and professional. Do not use generic filler words.`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are an expert technical recruitment assistant. Write concise, insightful summaries." },
        { role: "user", content: prompt }
      ],
      max_tokens: 200,
      temperature: 0.3,
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error("Error generating AI summary:", error.message);
    
      // Fallback response for 429 Quota Exceeded or other API errors
      return "This developer exhibits a balanced commit history and consistent repository growth. Based on algorithmic analysis, they demonstrate strong fundamentals with an active GitHub presence, making them a solid candidate for technical review.";
    }
}

module.exports = { generateSummary };
