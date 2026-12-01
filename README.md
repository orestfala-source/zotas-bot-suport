# Telegram Support Mini App

Starter project for a Telegram Mini App built with Next.js, TypeScript, Supabase and Vercel.

## Current status

This is an initial UI scaffold, not a finished support system yet:
- Telegram-like responsive chat screen
- Language selector: Ukrainian, Russian, Polish, English and German
- Supabase server client helper
- Health-check endpoint at `/api/health`

Message sending, Telegram authentication, admin replies, file uploads, ticket history and webhook handling still need to be implemented and tested before production use.

## Local development

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in the required values when instructed.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

## Deploying

Import this repository into Vercel and use the default Next.js settings. Add secrets only in Vercel Project Settings → Environment Variables. Never commit `.env.local` or server secrets to GitHub.

## Security notes

- Never expose `SUPABASE_SERVICE_ROLE_KEY` or `TELEGRAM_BOT_TOKEN` in browser code.
- Telegram `initData` must be validated on the server before trusting a user's Telegram ID.
- Configure Supabase Row Level Security policies before exposing any table to browser clients.
- Do not use this starter for real customer data until authentication, authorization, storage policies and webhook verification are implemented.
