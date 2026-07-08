import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NovaFlow Studio",
  description:
    "A premium SaaS authentication experience with polished sign-in, sign-up, and dashboard flows.",
  keywords: ["saas", "authentication", "dashboard", "supabase", "next.js"],
  authors: [{ name: "NovaFlow Studio" }],
  creator: "NovaFlow Studio",
  openGraph: {
    title: "NovaFlow Studio",
    description: "Premium SaaS experience built with Next.js and Supabase.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#020617",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#020617] text-slate-100 antialiased">
        <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.2),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.16),_transparent_28%),linear-gradient(135deg,_#020617_0%,_#0f172a_45%,_#1e1b4b_100%)]">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,_rgba(255,255,255,0.03),_transparent_40%,_rgba(255,255,255,0.02))]" />
          <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
            <div className="w-full max-w-md" aria-live="polite" />
          </div>
          <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-1 flex-col px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex-1">{children}</div>
          </div>
        </div>
      </body>
    </html>
  );
}
