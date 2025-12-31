import { TWITTER_API_KEY, TWITTER_API_BASE_URL, CONFIG } from '../config';

// ------------------------------------------------------------------ //
//  🔑  CONFIG
// ------------------------------------------------------------------ //
const BASE = TWITTER_API_BASE_URL;
const API_KEY = TWITTER_API_KEY;
const HEADERS = {"X-API-Key": API_KEY};
const SOFT_FAIL = CONFIG.SOFT_FAIL;
let LOG: string[] = [];

interface TweetData {
  id: string;
  retweetCount?: number;
  retweeted_tweet?: any;
  [key: string]: any;
}

interface UserData {
  id?: string;
  userName?: string;
  name?: string;
  description?: string;
  followers?: number;
  following?: number;
  statusesCount?: number;
  favouritesCount?: number;
  profilePicture?: string;
  coverPicture?: string;
  [key: string]: any;
}

function _log(msg: string): void {
  LOG.push(msg);
  console.log(msg);
}

// ------------------------------------------------------------------ //
//  🔧  LOW-LEVEL GET
// ------------------------------------------------------------------ //
async function _get(path: string, params: Record<string, any> = {}): Promise<Record<string, any>> {
  const url = new URL(path, BASE);
  Object.keys(params).forEach(key => {
    if (params[key] !== undefined) {
      url.searchParams.append(key, params[key]);
    }
  });
  
  const t0 = Date.now();
  
  try {
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: HEADERS,
    });
    
    const dt = (Date.now() - t0) / 1000;
    const contentLength = response.headers.get('content-length') || '0';
    _log(`GET ${path} • ${response.status} • ${parseInt(contentLength).toLocaleString()} B • ${dt.toFixed(1)}s • params=${JSON.stringify(params)}`);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data || {};
  } catch (error) {
    _log(`Error in GET ${path}: ${error}`);
    if (!SOFT_FAIL) {
      throw error;
    }
    return {};
  }
}

// ------------------------------------------------------------------ //
//  📄  PROFILE
// ------------------------------------------------------------------ //
async function fetchProfile(username: string): Promise<Record<string, any>> {
  const payload = await _get("/twitter/user/info", { userName: username });
  const out = payload.data || {};
  
  if (!out || Object.keys(out).length === 0) {
    _warn(`No profile found for @${username}`);
  }
  
  return {
    title: "Profile",
    id: out.id,
    username: out.userName,
    name: out.name,
    bio: out.description,
    counts: {
      followers: out.followers,
      following: out.following,
      tweets: out.statusesCount,
      likes: out.favouritesCount,
    },
    images: {
      profile_pic_url: out.profilePicture,
      banner_url: out.coverPicture,
    },
    raw: out,
  };
}

// ------------------------------------------------------------------ //
//  📝  TWEETS
// ------------------------------------------------------------------ //
async function fetchLastTweets(username: string, pages: number = 3): Promise<TweetData[]> {
  const tweets: TweetData[] = [];
  let cursor = "";
  
  for (let page = 1; page <= pages; page++) {
    const payload = await _get("/twitter/user/last_tweets", { userName: username, cursor });
    // The API structure is: {status, code, msg, data: {tweets: [...]}}
    const pageTweets = payload.data?.tweets || [];
    tweets.push(...pageTweets);
    
    if (!payload.has_next_page || !payload.next_cursor) {
      break;
    }
    cursor = payload.next_cursor;
  }
  
  if (tweets.length === 0) {
    _warn(`No tweets returned for @${username}`);
  }
  
  return tweets;
}

function splitOriginalsAndRetweets(tweets: TweetData[]): [TweetData[], TweetData[]] {
  const originals: TweetData[] = [];
  const retweets: TweetData[] = [];
  
  tweets.forEach(t => {
    if (t.retweeted_tweet) {
      retweets.push(t);
    } else {
      originals.push(t);
    }
  });
  
  return [originals, retweets];
}

// ------------------------------------------------------------------ //
//  🔄  RETWEETERS
// ------------------------------------------------------------------ //
async function fetchRetweeterSamples(topOriginals: TweetData[], sampleSize: number = 10): Promise<Record<string, any[]>> {
  const samples: Record<string, any[]> = {};
  
  for (const t of topOriginals) {
    const tid = t.id;
    const payload = await _get("/twitter/tweet/retweeters", { tweetId: tid });
    const users = (payload.users || []).slice(0, sampleSize);
    
    if (users.length === 0) {
      _warn(`No retweeters found for tweet ${tid}`);
    }
    
    samples[tid] = users.map((u: UserData) => ({
      id: u.id,
      username: u.userName
    }));
  }
  
  return samples;
}

// ------------------------------------------------------------------ //
//  👥  FOLLOWERS / FOLLOWINGS
// ------------------------------------------------------------------ //
async function fetchFollowers(username: string, pages: number = 1): Promise<UserData[]> {
  const payload = await _get("/twitter/user/followers", { userName: username });
  // API returns followers directly at root level: {followers: [...], status, msg, code}
  const followers = payload.followers || [];
  
  if (followers.length === 0) {
    _warn(`No followers returned for @${username}`);
  }
  
  return followers.slice(0, 200 * pages);
}

async function fetchFollowings(username: string, pages: number = 1): Promise<UserData[]> {
  const payload = await _get("/twitter/user/followings", { userName: username });
  // API returns followings directly at root level: {followings: [...], status, msg, code}
  const followings = payload.followings || [];
  
  if (followings.length === 0) {
    _warn(`No followings returned for @${username}`);
  }
  
  return followings.slice(0, 200 * pages);
}

// ------------------------------------------------------------------ //
//  🔔  MENTIONS
// ------------------------------------------------------------------ //
async function fetchMentions(username: string, pages: number = 2): Promise<TweetData[]> {
  const tweets: TweetData[] = [];
  let cursor = "";
  
  for (let page = 0; page < pages; page++) {
    const payload = await _get("/twitter/user/mentions", { userName: username, cursor });
    // API returns tweets directly at root level: {tweets: [...], status, msg}
    const pageTweets = payload.tweets || [];
    tweets.push(...pageTweets);
    
    if (!payload.has_next_page || !payload.next_cursor) {
      break;
    }
    cursor = payload.next_cursor;
  }
  
  if (tweets.length === 0) {
    _warn(`No mentions for @${username}`);
  }
  
  return tweets;
}

// ------------------------------------------------------------------ //
//  🛠️  HELPERS
// ------------------------------------------------------------------ //
function _warn(msg: string): void {
  if (SOFT_FAIL) {
    _log(`[WARN] ${msg}`);
  } else {
    throw new Error(msg);
  }
}

function _mean(numbers: number[]): number {
  if (numbers.length === 0) return 0;
  return numbers.reduce((a, b) => a + b, 0) / numbers.length;
}

// ------------------------------------------------------------------ //
//  🧰  MAIN HANDLER
// ------------------------------------------------------------------ //
export async function handler(username: string): Promise<Record<string, any>> {
  // Clear log for new request
  LOG = [];
  
  try {
    const profile = await fetchProfile(username);
    const tweetsAll = await fetchLastTweets(username);
    const [originals, retweets] = splitOriginalsAndRetweets(tweetsAll);
    
    const avgRetweet = _mean(originals.map(t => t.retweetCount || 0));
    const topOriginals = originals
      .sort((a, b) => (b.retweetCount || 0) - (a.retweetCount || 0))
      .slice(0, 5);
    
    const rtSamples = await fetchRetweeterSamples(topOriginals);
    const followersSample = await fetchFollowers(username);
    const followingsSample = await fetchFollowings(username);
    const mentions = await fetchMentions(username);
    
    const data = {
      "Profile": profile,
      "Tweets (originals)": originals,
      "Tweets (retweets)": retweets,
      "Average Retweet Count": avgRetweet,
      "Retweeter Samples (top originals)": rtSamples,
      "Followers Sample": followersSample.slice(0, 50),
      "Followings Sample": followingsSample.slice(0, 50),
      "Recent Mentions": mentions,
      "Debug Log": LOG,
    };

    console.log('RAW-SCRAPE-RESULT', JSON.stringify(data, null, 2));
    return data;
  } catch (error) {
    _log(`Error in handler: ${error}`);
    return {
      "Error": error?.toString() || "Unknown error occurred",
      "Debug Log": LOG,
    };
  }
}

// ------------------------------------------------------------------ //
//  🚀  ENTRY-POINT
// ------------------------------------------------------------------ //
function _clean(handle: string): string {
  handle = handle.trim();
  if (handle.startsWith("http")) {
    const match = handle.match(/twitter\.com\/([^/?]+)/);
    if (match) {
      handle = match[1];
    }
  }
  return handle.replace(/^@/, "");
}

export async function scrapeTwitter(twitterUsername: string): Promise<Record<string, any>> {
  // Validate API key is set
  if (!API_KEY || API_KEY.trim() === "") {
    return {
      "Error": "Twitter API key not configured. Please edit config.ts and add your API key from twitterapi.io",
      "Debug Log": ["API key validation failed - please check config.ts"],
    };
  }

  const cleanUsername = _clean(twitterUsername);
  return await handler(cleanUsername);
} 