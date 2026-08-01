import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Original Anushka",
  description: "Factory Restore Required. A Friendship Day archive.",
  openGraph: {
    title: "The Original Anushka",
    description: "Factory Restore Required. A Friendship Day archive.",
    type: "website",
  },
  // Public by link, but kept out of search results — it's full of photos of
  // someone who did not ask to be searchable. Delete this block to allow
  // indexing (and drop public/robots.txt too).
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <head>
        {/*
          Fonts are linked at runtime (not bundled via next/font) so the build
          never depends on network access. Inter + JetBrains Mono, with a
          system stack fallback declared in the inline style below.
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
        />
        <style>{`
          :root {
            --font-sans: "Inter", ui-sans-serif, system-ui, -apple-system,
              "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular,
              "SF Mono", Menlo, Consolas, monospace;
          }
        `}</style>
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
