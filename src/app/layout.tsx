import type { Metadata } from "next";
import { DOMAIN } from "@/constants";
import { pageMetadata, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/metadata";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { GlobalProviders } from "./providers";
import GlobalFrame from "@/components/GlobalFrame";

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(DOMAIN),
  ...pageMetadata(SITE_TITLE, SITE_DESCRIPTION, "/"),
  alternates: undefined,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <GlobalProviders>
      <html lang="en" className="dark bg-neutral-900">
        <head>
          {/* umami analytics */}
          {process.env.NODE_ENV === "production" && (
            <script
              defer
              src="https://umami-production-252d.up.railway.app/script.js"
              data-website-id="6f8d7dc6-7169-4301-bafa-ef4347014341"
            ></script>
          )}

          <link
            rel="stylesheet"
            type="text/css"
            href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
          />
        </head>
        <body className={`${fontSans.variable} ${fontMono.variable} bg-neutral-900`}>
          {children}
          <GlobalFrame />
        </body>
      </html>
    </GlobalProviders>
  );
}
