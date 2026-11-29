import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ProgressProvider } from "@/lib/game/progress";
import { Shell } from "@/components/Shell";
import { APP_NAME, TAGLINE } from "@/lib/brand";
import { BOOT_SCRIPT } from "@/lib/league";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument-serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: { default: APP_NAME, template: `%s · ${APP_NAME}` },
  description: TAGLINE,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f1e8" },
    { media: "(prefers-color-scheme: dark)", color: "#16130f" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Privacy-friendly event counts (no cookies). Unset locally and in previews, so nothing loads there.
  const goat = process.env.NEXT_PUBLIC_GOATCOUNTER_CODE;
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Applies the saved league colour and enables scroll reveals before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body className="min-h-screen font-sans">
        <ProgressProvider>
          <Shell>{children}</Shell>
        </ProgressProvider>
        {goat && <Script data-goatcounter={`https://${goat}.goatcounter.com/count`} src="https://gc.zgo.at/count.js" strategy="afterInteractive" />}
      </body>
    </html>
  );
}
