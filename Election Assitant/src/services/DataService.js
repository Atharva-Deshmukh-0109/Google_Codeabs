import axios from 'axios';
import mockData from './MockElectionProvider.json';

/**
 * Strategy Pattern Implementation for Election Data Fetching
 */

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds
const cache = new Map();

const isCacheValid = (key) => {
  const cached = cache.get(key);
  return cached && (Date.now() - cached.timestamp < CACHE_DURATION);
};

// --- STRATEGIES ---

/**
 * Wikimedia Commons Strategy: Fetches politician images via their names.
 */
const fetchWikimediaImage = async (query) => {
  try {
    // Adding redirects=1 to handle name variations/redirects
    // Requesting 1000px width for high fidelity
    const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(query)}&prop=pageimages&format=json&pithumbsize=1000&redirects=1&origin=*`;
    const response = await axios.get(url);
    const pages = response.data.query.pages;
    const pageId = Object.keys(pages)[0];
    
    if (pageId === '-1' || !pages[pageId].thumbnail) {
      console.warn(`No image found for: ${query}`);
      return null;
    }
    
    let source = pages[pageId].thumbnail.source;
    // Robustly ensuring 1000px if the API returns a default smaller thumb
    if (source.includes('px-')) {
      source = source.replace(/\/\d+px-/, '/1000px-');
    }
    
    return source;
  } catch (error) {
    console.error(`Wikimedia fetch failed for ${query}:`, error);
    return null;
  }
};

/**
 * ECI Scraper Strategy: Targets JSON structures used by results.eci.gov.in
 * Note: During live elections, ECI often serves JSON chunks from specific CDN paths.
 */
const fetchECILiveData = async (state, year) => {
  const cacheKey = `eci_${state}_${year}`;
  if (isCacheValid(cacheKey)) return cache.get(cacheKey).data;

  try {
    // Hypothetical endpoint based on historical JSON patterns used by ECI CDN
    // Example: https://results.eci.gov.in/Result2024/json/S24/ConstituencywiseS241.json
    const url = `https://results.eci.gov.in/json/${state}${year}/live.json`;
    const response = await axios.get(url, { timeout: 5000 });
    
    cache.set(cacheKey, { data: response.data, timestamp: Date.now() });
    return response.data;
  } catch (error) {
    console.warn(`ECI Live endpoint inactive for ${state}. Using fallback logic.`);
    throw error; // Let the orchestrator handle fallback
  }
};

/**
 * PRS Legislative Research Strategy: Fetches candidate background data.
 */
const fetchPRSBackground = async (mpId) => {
  try {
    // PRS data is often structured as accessible JSON indices on their open data portal
    const url = `https://prsindia.org/api/v1/mp-profiles/${mpId}.json`;
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('PRS data fetch failed:', error);
    return null;
  }
};

// --- DATA ORCHESTRATOR ---

const DataService = {
  /**
   * Retrieves a candidate's full profile by combining multiple sources.
   */
  getCandidateProfile: async (name, mpId) => {
    try {
      const [image, background] = await Promise.all([
        fetchWikimediaImage(name),
        mpId ? fetchPRSBackground(mpId) : Promise.resolve(null)
      ]);

      return {
        name,
        image: image || 'https://placehold.co/400x500?text=No+Photo',
        background: background || 'No profile data available'
      };
    } catch (error) {
      // Automatic Fallback to Mock Data
      return mockData.generalElection2024.candidates.find(c => c.name.includes(name)) || null;
    }
  },

  /**
   * Fetches latest election stats with robust error handling and fallback.
   */
  getElectionStats: async (state, year) => {
    try {
      return await fetchECILiveData(state, year);
    } catch (error) {
      console.log('Orchestrator: Redirecting to MockElectionProvider');
      return mockData.generalElection2024.stats;
    }
  },

  getTimeline: async () => {
    // Timelines are less volatile, but still benefit from caching
    return mockData.generalElection2024.timeline;
  }
};

export default DataService;
