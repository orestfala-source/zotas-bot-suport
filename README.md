# Telegram Support Mini App
Dark Telegram-inspired Next.js Mini App with Supabase and Telegram webhook.

## Included now
- Server-side Telegram Mini App initData HMAC validation
- Ticket creation and text messages
- Admin Telegram notifications
- Admin replies by replying to notification messages
- Inline button to close a ticket
- Five UI languages and dark theme

## Not yet included
File/photo/video uploads, live auto-refresh, persistent language preference, rate limiting, spam controls, delivery retry queue, and production monitoring. Test with non-sensitive data before real use.

## Supabase
Run `supabase/schema.sql` once in SQL Editor. Use the project's URL and Secret key in Vercel. Never expose the Secret key in browser code.

## Vercel environment variables
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase Secret key (server only)
- `TELEGRAM_BOT_TOKEN`: token from BotFather (server only)
- `TELEGRAM_WEBHOOK_SECRET`: random 32+ character string using A-Z, a-z, 0-9, `_` or `-`
- `ADMIN_TELEGRAM_IDS`: comma-separated numeric Telegram user IDs
- `APP_URL`: deployed HTTPS URL without trailing slash

Import repo into Vercel as Next.js, add variables, deploy. Redeploy after editing variables.

## Connect Telegram webhook
After deployment, visit once:
`https://YOUR-DOMAIN/api/telegram/setup?key=YOUR_TELEGRAM_WEBHOOK_SECRET`
Use URL encoding if your secret contains special URL characters. The setup endpoint registers Telegram's webhook.
Open the bot in Telegram and send `/start`. Admins must also send `/start` to the bot before it can message them.

## Admin workflow
Users open Mini App from the bot and create a ticket. Admins receive a Telegram notification. Reply using Telegram's Reply action on that notification. Close with the inline button.

## Security
Keep all secrets private. Never use `NEXT_PUBLIC_` for server secrets. RLS stays enabled; no public policies are created. Telegram initData is verified server-side on each API request.
