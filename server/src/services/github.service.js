const axios = require('axios');

const getAuthHeaders = () => ({
  Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
  Accept: 'application/vnd.github.v3+json',
});

const githubApi = axios.create({
  baseURL: 'https://api.github.com',
});

githubApi.interceptors.request.use((config) => {
  if (process.env.GITHUB_TOKEN) {
    config.headers = getAuthHeaders();
  }
  return config;
});

async function fetchProfile(username) {
  try {
    const { data } = await githubApi.get(`/users/${username}`);
    return data;
  } catch (error) {
    console.error(`Error fetching profile for ${username}:`, error.message);
    throw error;
  }
}

async function fetchAllRepositories(username) {
  let repos = [];
  let page = 1;
  let hasMore = true;

  try {
    while (hasMore && page <= 5) { // Limit to 5 pages (500 repos) to avoid massive rate limits initially
      const { data } = await githubApi.get(`/users/${username}/repos`, {
        params: { per_page: 100, page, sort: 'updated' },
      });
      repos = repos.concat(data);
      if (data.length < 100) {
        hasMore = false;
      } else {
        page++;
      }
    }
    return repos;
  } catch (error) {
    console.error(`Error fetching repos for ${username}:`, error.message);
    throw error;
  }
}

async function fetchRecentEvents(username) {
  try {
    const { data } = await githubApi.get(`/users/${username}/events/public`, {
      params: { per_page: 100 },
    });
    return data;
  } catch (error) {
    console.error(`Error fetching events for ${username}:`, error.message);
    throw error;
  }
}

async function fetchContributions(username) {
  const query = `
    query($userName:String!) {
      user(login: $userName){
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                date
              }
            }
          }
          totalCommitContributions
          totalIssueContributions
          totalPullRequestContributions
          totalPullRequestReviewContributions
        }
      }
    }
  `;

  try {
    const headers = process.env.GITHUB_TOKEN ? getAuthHeaders() : {};
    const { data } = await axios.post(
      'https://api.github.com/graphql',
      { query, variables: { userName: username } },
      { headers }
    );
    return data?.data?.user?.contributionsCollection;
  } catch (error) {
    console.error(`Error fetching contributions for ${username}:`, error.message);
    throw error;
  }
}

module.exports = {
  fetchProfile,
  fetchAllRepositories,
  fetchRecentEvents,
  fetchContributions,
};
