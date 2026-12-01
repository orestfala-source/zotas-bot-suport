import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
export const metadata: Metadata = { title: "Підтримка", description: "Telegram Support Mini App" };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#17212b" };
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="uk"><head><Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" /></head><body>{children}</body></html>;
}
