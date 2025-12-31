# Twitter Scraper App

A simple Expo iOS app that allows you to scrape Twitter data by entering a Twitter handle. The app will fetch and display raw Twitter data including profile information, tweets, followers, and more.

## 🚀 Features

- **Profile Information**: Get user profile details, follower counts, bio, etc.
- **Tweet Analysis**: Fetch original tweets and retweets with engagement metrics
- **Follower Insights**: Sample of followers and followings
- **Mention Tracking**: Recent mentions of the user
- **Raw Data Display**: View all scraped data in raw JSON format

## 📋 Prerequisites

1. **Node.js** (v16 or higher)
2. **Expo CLI**: `npm install -g @expo/cli`
3. **Twitter API Key** from [twitterapi.io](https://twitterapi.io/)

## 🛠️ Setup

1. **Get your Twitter API key**:
   - Visit [twitterapi.io](https://twitterapi.io/)
   - Sign up and get your API key

2. **Configure the API key**:
   - Open `config.ts`
   - Replace `"YOUR_API_KEY_HERE"` with your actual API key:
   ```typescript
   export const TWITTER_API_KEY = "your_actual_api_key_here";
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

## 🏃‍♂️ Running the App

### iOS Simulator
```bash
npm run ios
```

### Physical iOS Device
1. Install Expo Go from the App Store
2. Run: `npm start`
3. Scan the QR code with your camera

### Web (for testing)
```bash
npm run web
```

## 📱 How to Use

1. Launch the app
2. Enter a Twitter handle in the format `@username` (e.g., `@elonmusk`)
3. Tap the "Scrape" button
4. View the raw scraped data in JSON format
5. Use "Clear" to reset and try another username

## 📊 Data Returned

The app returns comprehensive Twitter data including:

- **Profile**: Username, display name, bio, follower counts, profile images
- **Tweets (originals)**: User's original tweets with engagement metrics
- **Tweets (retweets)**: Retweets by the user
- **Average Retweet Count**: Statistical analysis of engagement
- **Retweeter Samples**: Sample users who retweeted top posts
- **Followers Sample**: Sample of the user's followers (up to 50)
- **Followings Sample**: Sample of users the person follows (up to 50)
- **Recent Mentions**: Recent tweets mentioning the user
- **Debug Log**: Detailed log of API calls and operations

## ⚙️ Configuration

You can modify the scraping behavior in `config.ts`:

```typescript
export const CONFIG = {
  SOFT_FAIL: true,      // Set to false to throw exceptions instead of logging
  DEFAULT_PAGES: 3,     // Number of pages to fetch for tweets
  SAMPLE_SIZE: 10,      // Sample size for retweeters
};
```

## 🐛 Troubleshooting

### "API key not configured" error
- Make sure you've edited `config.ts` with your actual API key
- Ensure the API key doesn't contain extra spaces or quotes

### Network errors
- Check your internet connection
- Verify your API key is valid and active
- Some Twitter accounts may be private or restricted

### App won't start
- Run `npm install` to ensure all dependencies are installed
- Try clearing the Expo cache: `expo r -c`

## 📝 API Limitations

- The app uses the twitterapi.io service which may have rate limits
- Some Twitter accounts may be private or have restricted access
- Large accounts with many tweets may take longer to process

## 🔒 Privacy & Security

- Your API key is stored locally in the app configuration
- No data is stored permanently - everything is fetched fresh each time
- Raw data is displayed as-is without modification

## 🛠️ Development

To modify or extend the app:

1. **Twitter Scraper Logic**: Edit `services/twitterScraper.ts`
2. **UI Components**: Edit `App.tsx`
3. **Configuration**: Edit `config.ts`

The scraper service is a TypeScript conversion of the original Python scraping logic, maintaining the same structure and functionality.

## 📄 License

This project is for educational and research purposes. Please respect Twitter's Terms of Service and rate limits when using this application. 