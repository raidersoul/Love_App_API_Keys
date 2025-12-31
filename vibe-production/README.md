
# Vibe - AI Dating Assistant (Production Ready)

A beautiful, ethical, and production-ready React Native/Expo app that creates personalized date ideas by analyzing social media vibes using AI.

## ✨ Features

### 🛡️ Ethical & Privacy-First
- **Comprehensive ethical warnings** and consent flows
- **Terms of Service** and Privacy Policy integration
- **Local storage only** - no server-side data retention
- **Permission-based** usage guidelines
- **Transparent data handling** with clear user controls

### 🎯 Smart Date Generation
- **Twitter profile analysis** via secure backend API
- **Multiple date types**: Spontaneous, Lunch, Outdoor
- **Location-specific** recommendations
- **Customizable AI prompts** for personalized results
- **Cinematic, emotionally-resonant** date ideas

### 💫 Beautiful UI/UX
- **Modern mobile-first design** with smooth animations
- **Intuitive navigation** with tab and stack navigators
- **Responsive components** with beautiful shadows and gradients
- **Professional color scheme** and typography
- **Delightful micro-interactions** and loading states

### 💾 Smart Storage & Sharing
- **Save favorite ideas** with personal notes and ratings
- **Bulk operations** - select, share, or delete multiple ideas
- **Native sharing** integration for easy idea sharing
- **App sharing** functionality to spread the word
- **Local storage management** with usage statistics

### 🔐 Security Features
- **Backend API proxy** for secure API key management
- **Rate limiting** and error handling
- **Input validation** and sanitization
- **Secure environment variable** management
- **Production-ready** architecture

## 🏗️ Architecture

### Frontend (React Native/Expo)
- **React Native 0.79** with Expo SDK 53
- **TypeScript** for type safety
- **React Navigation 7** for smooth navigation
- **Context API** for state management
- **AsyncStorage** for local persistence
- **Beautiful custom components** with consistent theming

### Backend (Node.js/Express)
- **Secure API proxy** for Twitter and OpenAI APIs
- **Environment-based** configuration
- **Rate limiting** and CORS protection
- **Error handling** and logging
- **Health check** endpoints

### Key Components
```
vibe-app/
├── components/
│   ├── ui/           # Reusable UI components
│   ├── DateTypeCard  # Date type selection
│   ├── IdeaCard      # Date idea display
│   └── ProfileHeader # Twitter profile display
├── screens/
│   ├── WelcomeScreen          # Onboarding
│   ├── EthicalWarningScreen   # Ethics & consent
│   ├── TermsOfServiceScreen   # Legal agreements
│   ├── GenerateScreen         # Main generation flow
│   ├── SavedIdeasScreen       # Saved ideas management
│   └── ProfileScreen          # User settings
├── services/
│   ├── apiService     # Backend API integration
│   ├── storageService # Local storage management
│   └── sharingService # Native sharing features
└── context/
    └── AppContext     # Global state management

backend/
├── server.js         # Express server with API routes
├── .env             # Environment variables (secure)
└── package.json     # Backend dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator or Android Emulator (or physical device)

### Installation

1. **Start the Backend**
```bash
cd backend
npm install
npm start
# Backend runs on http://localhost:3001
```

2. **Update Backend URL**
```bash
# In vibe-app/config.ts, update:
BASE_URL: 'http://YOUR_IP_ADDRESS:3001'  # Replace with your machine's IP
```

3. **Start the Mobile App**
```bash
cd vibe-app
yarn install
expo start
# Scan QR code with Expo Go app
```

### Environment Setup

The backend uses secure environment variables:
```env
TWITTER_API_KEY=your_twitter_api_key
OPENAI_API_KEY=your_openai_api_key
PORT=3001
NODE_ENV=development
```

## 📱 User Experience Flow

1. **Onboarding** - Welcome → Ethical Guidelines → Terms Acceptance
2. **Profile Analysis** - Enter Twitter handle → Secure analysis
3. **Date Planning** - Choose type & location → Customize AI prompt
4. **Results** - Beautiful date ideas → Save & share favorites
5. **Management** - Organize saved ideas → Rate & add notes

## 🎨 Design System

### Colors
- **Primary**: `#FF6B6B` (Coral Pink)
- **Secondary**: `#4ECDC4` (Soft Blue)
- **Accent**: `#45B7D1` (Sky Blue)
- **Background**: `#F7F9F9` (Off-White)
- **Surface**: `#FFFFFF` (Pure White)

### Typography
- **Headings**: Poppins (Bold/Semi-Bold)
- **Body**: Inter (Regular/Medium/Semi-Bold)
- **Consistent sizing** and spacing

### Components
- **Rounded corners** and subtle shadows
- **Smooth animations** with Framer Motion patterns
- **Accessible** color contrast and touch targets
- **Responsive** design for all screen sizes

## 🛡️ Security & Privacy

### Data Protection
- **No server-side storage** of personal data
- **Local-only** saved ideas and user preferences
- **Secure API** proxying to hide keys from client
- **HTTPS enforcement** in production

### Ethical Guidelines
- **Consent-first** approach with multiple warnings
- **Transparent** about data usage and limitations
- **Clear boundaries** on acceptable use
- **User control** over all stored data

### Rate Limiting
- **API rate limiting** to prevent abuse
- **Retry logic** with exponential backoff
- **Error handling** with user-friendly messages

## 🔧 Customization

### AI Prompts
Users can customize AI behavior with:
- **Date type selection** (Spontaneous/Lunch/Outdoor)
- **Custom prompt instructions** for specific preferences
- **Location-specific** recommendations

### Theming
Easy theme customization via `config.ts`:
```typescript
export const THEME = {
  colors: { /* your colors */ },
  fonts: { /* your fonts */ },
  spacing: { /* your spacing */ },
  // ...
};
```

## 📊 Analytics & Monitoring

### Built-in Metrics
- **Usage statistics** in user profile
- **Storage monitoring** with size tracking
- **Error logging** for debugging
- **Performance monitoring** ready

## 🚀 Deployment

### Mobile App
```bash
# Build for production
expo build:android  # or expo build:ios
```

### Backend
```bash
# Deploy to your preferred platform
# Update CORS origins for production domains
# Set production environment variables
```

## 🤝 Contributing

1. Follow the **ethical guidelines** in development
2. Maintain **type safety** with TypeScript
3. Write **accessible** and **responsive** components
4. Test on **multiple devices** and orientations
5. Document **new features** and **breaking changes**

## 📄 License

This project is designed for ethical use only. Please respect user privacy and obtain proper consent before analyzing social media profiles.

## 💬 Support

For questions or issues:
- **Email**: support@vibe-dating.app
- **Documentation**: Full API and component docs included
- **Security**: Report security issues responsibly

---

**Built with ❤️ for ethical, beautiful, and meaningful connections.**
