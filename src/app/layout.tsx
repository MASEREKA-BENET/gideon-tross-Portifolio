import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { profile } from "@/data/profile";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined)
  ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(configuredSiteUrl),
  title: `${profile.name} | ${profile.title}`,
  description: profile.intro,
  openGraph: {
    title: `${profile.name} | ${profile.title}`,
    description: profile.intro,
    type: "website",
    locale: "en_UG",
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image", title: `${profile.name} | ${profile.title}`, description: profile.intro, images: ["/opengraph-image"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning><body><ThemeProvider>{children}</ThemeProvider></body></html>;
}
