# AI Chat Assistant

A production-style React Native + Expo AI chatbot with persistent local chat history, loading states, error handling, responsive UI, and a secure Node/Express backend for OpenAI requests.

## Features

- Modern mobile chat UI
- OpenAI-powered responses
- Local chat-history persistence with AsyncStorage
- New chat and conversation history
- Delete conversations with confirmation
- Loading indicator
- Network, timeout, rate-limit and API error handling
- Multiline message input
- Keyboard-aware chat screen
- Expo Router navigation
- Secret API key kept on the backend

## Requirements

- Node.js 20+
- npm
- Expo Go or an Android/iOS development environment
- OpenAI API key

## Install mobile app

From the project root:

```bash
npm install
npx expo start
```

## Install backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and set:

```env
OPENAI_API_KEY=your_real_key
OPENAI_MODEL=gpt-4o-mini
PORT=3000
```

Start the backend:

```bash
npm start
```

## Connect a physical phone

The phone and computer should be on the same Wi-Fi network.

The mobile service defaults to `http://localhost:3000`, which works for an emulator on the same machine. For a physical phone, set the backend URL in `services/aiService.ts` or expose it through Expo environment configuration:

```env
EXPO_PUBLIC_BACKEND_URL=http://YOUR_COMPUTER_IP:3000
```

For example, use your computer's local IPv4 address, not `localhost`.

## Test

1. Start backend.
2. Start Expo.
3. Open the app.
4. Tap Start New Chat.
5. Send `Hello`.
6. Verify the AI response.
7. Return to Chat History.
8. Close/reopen the app and verify the conversation remains.
9. Delete the conversation and confirm removal.

## Security

Never commit `.env` or expose `OPENAI_API_KEY` in the mobile bundle. The backend is responsible for AI API authentication.

## Notes

For production deployment, put the backend behind HTTPS, add authentication/rate limiting, validate request sizes, and use a managed database if server-side history is required.
