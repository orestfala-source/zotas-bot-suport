# Telegram Support Mini App — v2
Dark Telegram-inspired Next.js Mini App with Supabase and Telegram webhook.

## Features
- Telegram Mini App initData HMAC validation on server for every protected API request.
- Five UI languages and dark Telegram-like theme.
- User ticket creation, message history, and ticket closing.
- Admin-only mode switch in the app header. It is returned only for Telegram IDs in `ADMIN_TELEGRAM_IDS` and every admin API independently checks the allowlist.
- Admin ticket list, ticket conversation, in-app replies, and closing.
- Admin Telegram notifications and existing Telegram Reply workflow remain available.
- Safe JSON response parsing, pending-action guard, and automatic refresh of ticket/message lists.

## Supabase
Run `supabase/schema.sql` once for a new database. For an existing database, do not drop tables. Ensure `public.users` has a primary-key `id` column compatible with `tickets.user_id`, plus `first_name`, `username`, and `language`. If missing, add the latter columns with:

```sql
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS first_name TEXT NOT NULL DEFAULT 'Telegram user';
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS username TEXT;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS language TEXT NOT NULL DEFAULT 'uk';
```

Ensure `public.tickets.user_id` references `public.users(id)`. The app upserts the Telegram user before creating a ticket and returns a useful error if that upsert fails.

## Vercel environment variables
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase Secret key (server only)
- `TELEGRAM_BOT_TOKEN`: token from BotFather (server only)
- `TELEGRAM_WEBHOOK_SECRET`: random 32+ character string using A-Z, a-z, 0-9, `_` or `-`
- `ADMIN_TELEGRAM_IDS`: comma-separated numeric Telegram user IDs, e.g. `123456789,987654321`
- `APP_URL`: deployed HTTPS URL without trailing slash

Import the repository into Vercel as a Next.js project, add variables for Production (and Preview if needed), then deploy. Redeploy after changing variables.

## Connect Telegram webhook
After deployment, visit once:
`https://YOUR-DOMAIN/api/telegram/setup?key=YOUR_TELEGRAM_WEBHOOK_SECRET`
The setup endpoint registers Telegram's webhook. Open the bot in Telegram and send `/start`. Each admin must also send `/start` to the bot once so the bot can message them.

## Admin workflow
- Only Telegram accounts whose numeric IDs are listed in `ADMIN_TELEGRAM_IDS` see the Admin panel switch.
- In Admin mode, admins can see tickets, read messages, reply in the Mini App, and close tickets.
- Admins can also continue replying to Telegram notifications using Telegram's Reply action.

## Security
Keep all secrets private. Never use `NEXT_PUBLIC_` for server secrets. RLS stays enabled; no public policies are created. Telegram initData is verified server-side. Admin privileges are checked server-side, not just hidden in the UI.

## Limitations
This is a functional text-support version. Photo/video upload, typing indicators, delivery retry queue, advanced audit logs, and production monitoring are not included yet. Test with non-sensitive data before real use.
