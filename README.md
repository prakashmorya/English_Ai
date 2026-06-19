# AI English Speaking Coach

A complete mobile application for learning English through AI-powered conversation, pronunciation feedback, grammar correction, and role-play scenarios.

Built with **React Native (Expo)**, **TypeScript**, **Tailwind NativeWind**, and **Zustand** state management.

## Features

- 🎙️ **AI Speaking Partner** - Natural voice conversation with AI
- 📝 **Pronunciation Checker** - Score and feedback on your speech
- 📅 **Daily Speaking Practice** - Beginner to Advanced levels
- 📚 **Grammar Coach** - Real-time grammar correction and explanations
- 🎭 **Role Play Conversations** - Job interviews, travel, restaurants, etc.
- 📊 **Progress Dashboard** - Streaks, scores, XP, and weekly reports
- 🔐 **Authentication** - Email, Google Sign-In, or Guest mode
- ⭐ **Premium Features** - Unlimited conversations, IELTS/TOEFL practice
- 🌙 **Dark Mode** - Modern Duolingo-style design

## Tech Stack

- **Framework**: React Native with Expo SDK 51
- **Language**: TypeScript
- **Styling**: Tailwind CSS via NativeWind 4
- **State Management**: Zustand
- **Navigation**: React Navigation (Stack + Bottom Tabs)
- **AI Backend**: Ollama (offline) or OpenAI API
- **Speech-to-Text**: react-native-voice + Whisper
- **Text-to-Speech**: expo-speech + Coqui TTS
- **Storage**: AsyncStorage + SecureStore

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- For offline AI: [Ollama](https://ollama.ai) with Mistral/Llama models
- For STT: [Whisper.cpp](https://github.com/ggerganov/whisper.cpp) server (optional)
- For TTS: [Coqui TTS](https://github.com/coqui-ai/TTS) server (optional)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd AI-English-Coach

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your configuration
```

### Configure Environment

Edit `.env` file:

```env
# AI Backend: "ollama" (offline) or "openai" (online)
EXPO_PUBLIC_AI_BACKEND=ollama
EXPO_PUBLIC_OLLAMA_HOST=http://localhost:11434
EXPO_PUBLIC_OLLAMA_MODEL=mistral

# OpenAI (if using cloud)
EXPO_PUBLIC_OPENAI_API_KEY=sk-your-key
EXPO_PUBLIC_OPENAI_MODEL=gpt-4
```

### Running the App

```bash
# Start Expo dev server
npx expo start

# Run on Android
npx expo start --android

# Run on iOS
npx expo start --ios

# Run on Web
npx expo start --web
```

## Offline Setup (Ollama)

For fully offline operation, run a local LLM server:

```bash
# Install Ollama (macOS/Linux)
curl -fsSL https://ollama.ai/install.sh | sh

# Pull a model
ollama pull mistral

# Start Ollama (runs on port 11434)
ollama serve
```

## Building APK

### Using EAS Build (Recommended)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build APK (development)
eas build --platform android --profile preview

# Build APK (production)
eas build --platform android --profile production
```

### Local Build with Expo

```bash
# Generate Android credentials
expo credentials:manager

# Build locally
expo build:android
```

### Using Android Studio

```bash
# Export for Android Studio
npx expo run:android

# In Android Studio:
# Build -> Build Bundle(s) / APK(s) -> Build APK(s)
```

## iOS Build

```bash
# Build for iOS
npx expo run:ios

# Or using EAS
eas build --platform ios --profile production
```

## Project Structure

```
src/
├── api/              # API services (OpenAI, Ollama, STT, TTS)
├── components/       # Reusable UI components
│   ├── ui/           # Base components (Button, Card, Input, etc.)
│   ├── chat/         # Chat-related components
│   ├── practice/     # Practice-related components
│   ├── dashboard/    # Dashboard components
│   └── premium/      # Premium/paywall components
├── hooks/            # Custom React hooks
├── navigation/       # Navigation configuration
├── screens/          # App screens
│   ├── auth/         # Login, Register, Guest
│   ├── chat/         # Chat, VoiceChat
│   ├── practice/     # Pronunciation, Daily, Grammar
│   ├── roleplay/     # RolePlay list and session
│   ├── progress/     # Progress dashboard
│   ├── premium/      # Premium subscription
│   └── settings/     # App settings
├── stores/           # Zustand state stores
├── types/            # TypeScript type definitions
└── utils/            # Utilities and constants
```

## API Integration

### OpenAI (Online)
```typescript
EXPO_PUBLIC_AI_BACKEND=openai
EXPO_PUBLIC_OPENAI_API_KEY=sk-...
```

### Ollama (Offline)
```typescript
EXPO_PUBLIC_AI_BACKEND=ollama
EXPO_PUBLIC_OLLAMA_HOST=http://localhost:11434
```

The app auto-detects which backend to use based on environment variables.

## License

MIT
