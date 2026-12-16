import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { personal } from "@/data/personal";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const siteUrl = "https://paul-dev-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${personal.fullName} | Software Developer`,
    template: `%s | ${personal.fullName}`,
  },
  description:
    "Portfolio of Paul Mensah, a software developer specialising in modern, responsive web applications. Open to full-time roles, internships, freelance work, and collaborations.",
  keywords: [
    "Paul Mensah",
    "Software Developer",
    "Web Developer Portfolio",
    "Codetrain Africa",
    "Frontend Developer",
    "React Developer",
  ],
  authors: [{ name: personal.fullName }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${personal.fullName} | Software Developer`,
    description:
      "Software developer building modern, responsive, user-focused digital experiences.",
    siteName: `${personal.fullName} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.fullName} | Software Developer`,
    description:
      "Software developer building modern, responsive, user-focused digital experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent/20 selection:text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div
            aria-hidden
            className="grain-overlay pointer-events-none fixed inset-0 z-[60]"
          />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
