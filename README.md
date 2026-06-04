# TaskFlow

Expo + React Native app with NativeWind, Supabase auth, and TaskFlow screens.

## Setup

```bash
pnpm install
cp .env.example .env.local
# Add your Supabase URL and anon key, then:
pnpm start
```

## App routes

| Route | Screen |
|-------|--------|
| `/` | Landing |
| `/sign-in` | Sign in |
| `/sign-up` | Sign up |
| `/home` | Dashboard |
| `/create-task` | Create task |
| `/task/[id]` | Task detail |
