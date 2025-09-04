import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { NoSSR } from "@/components/no-ssr";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PlusGood - Tailored AI Solutions, for Good",
  description: "Specialized AI solutions that drive positive change. Strategic consulting, custom development, and seamless integration for your business needs.",
  keywords: ["AI", "artificial intelligence", "machine learning", "AI consulting", "AI development", "AI integration"],
  authors: [{ name: "PlusGood" }],
  creator: "PlusGood",
  openGraph: {
    title: "PlusGood - Tailored AI Solutions, for Good",
    description: "Specialized AI solutions that drive positive change. Strategic consulting, custom development, and seamless integration for your business needs.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "PlusGood - Tailored AI Solutions, for Good",
    description: "Specialized AI solutions that drive positive change.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('plusgood-theme');
                  if (theme === 'light' || theme === 'dark') {
                    document.documentElement.classList.add(theme);
                  } else {
                    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                    document.documentElement.classList.add(prefersDark ? 'dark' : 'light');
                  }
                } catch (e) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NoSSR>
          <ThemeProvider defaultTheme="dark" storageKey="plusgood-theme">
            {children}
          </ThemeProvider>
        </NoSSR>
      </body>
    </html>
  );
}
