import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import ThemeContextProvider from "@/context/theme-context";
import { Toaster } from "react-hot-toast";
import MotionProvider from "@/components/motion-provider";
import { getContent } from "@/lib/content";
import { siteUrl } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
// Bundled (SIL Open Font License, see app/fonts) so the build never depends on fetching it from Google.
const display = localFont({ src: "./fonts/SpaceGrotesk-Variable.woff2", variable: "--font-display", display: "swap", weight: "300 700" });

export async function generateMetadata(): Promise<Metadata> {
  const { profile, skills } = await getContent();
  const title = `${profile.name} | ${profile.title}`;
  const description = `${profile.title}${profile.company ? ` at ${profile.company}` : ""} ${profile.tagline}`.trim();
  const keywords = [
    profile.name,
    profile.title,
    "portfolio",
    ...profile.roles,
    ...skills.flatMap((g) => g.skills).slice(0, 15),
  ];

  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s | ${profile.name}` },
    description,
    applicationName: `${profile.name} Portfolio`,
    keywords,
    authors: [{ name: profile.name, url: siteUrl }],
    creator: profile.name,
    alternates: { canonical: "/" },
    openGraph: { title, description, type: "website", url: "/", siteName: profile.name, locale: "en_US" },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9f9f7" },
    { media: "(prefers-color-scheme: dark)", color: "#06070d" },
  ],
  colorScheme: "light dark",
};

// Runs before first paint so dark-mode visitors never see a light flash.
// Dark is the default look; visitors who pick light keep it.
const themeScript = `try{if(localStorage.getItem("theme")!=="light")document.documentElement.classList.add("dark")}catch(e){document.documentElement.classList.add("dark")}`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await getContent();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: profile.name,
        jobTitle: profile.title,
        url: siteUrl,
        email: `mailto:${profile.email}`,
        address: profile.location,
        sameAs: [profile.linkedin, profile.github].filter(Boolean),
        ...(profile.company ? { worksFor: { "@type": "Organization", name: profile.company } } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${profile.name} Portfolio`,
        publisher: { "@id": `${siteUrl}/#person` },
      },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${display.variable} !scroll-smooth`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          // "<" is escaped so profile text can never close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }}
        />
      </head>
      <body className="relative bg-canvas font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only z-[1001] rounded-lg bg-surface px-4 py-2 font-medium text-ink shadow-card focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <ThemeContextProvider>
          <MotionProvider>
            {children}
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  background: "rgb(var(--surface))",
                  color: "rgb(var(--ink))",
                  border: "1px solid rgb(var(--line))",
                },
              }}
            />
          </MotionProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
