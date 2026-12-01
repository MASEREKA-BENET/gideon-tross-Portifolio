import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Muhindo Gideon | Frontend Developer",
  description: "Portfolio of Muhindo Gideon, a Frontend Developer and Computer Science with Education student based in Kasese, Uganda.",
  openGraph: {
    title: "Muhindo Gideon | Frontend Developer",
    description: "Building practical digital experiences through creativity, technology, and continuous learning.",
    type: "website",
    locale: "en_UG",
  },
  twitter: { card: "summary_large_image", title: "Muhindo Gideon | Frontend Developer", description: "Frontend Developer based in Kasese, Uganda." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning><body><ThemeProvider>{children}</ThemeProvider></body></html>;
}
