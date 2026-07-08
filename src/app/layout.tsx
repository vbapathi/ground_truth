import type { Metadata } from "next";
import { NavTabs } from "@/components/nav-tabs";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Groundtruth — AI doesn't fail loud. It fails quiet.",
  description:
    "Two AI agents. Same model, same data, same question. Only one is grounded in the business vocabulary. Watch what happens.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Groundtruth",
    description:
      "Two AI agents. Same model, same data, same question. Only one has the ontology.",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const themeScript = `
(function() {
  try {
    var t = localStorage.getItem('groundtruth-theme');
    if (!t) t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    if (t === 'dark') document.documentElement.classList.add('dark');
  } catch(e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-canvas text-text-primary antialiased">
        <ThemeProvider>
          <NavTabs />
          <div className="pt-14">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
