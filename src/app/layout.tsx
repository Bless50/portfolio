// ============ ROOT LAYOUT ============
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-jakarta",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
    { media: "(prefers-color-scheme: light)", color: "#efeff0" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Njoh Bless Nde — Full-Stack Developer & GoHighLevel Automation Specialist",
  description:
    "Full-stack developer and GoHighLevel automation specialist building production web platforms, CRM workflows, and AI voice/WhatsApp agents.",
  keywords: [
    "Njoh Bless Nde",
    "Bless Nde",
    "Full-Stack Developer",
    "GoHighLevel Specialist",
    "CRM Automation",
    "AI Voice Agents",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Njoh Bless Nde" }],
  openGraph: {
    title: "Njoh Bless Nde — Full-Stack Developer & GoHighLevel Automation Specialist",
    description:
      "Production web platforms, CRM architecture, and AI automation systems.",
    type: "website",
    locale: "en_US",
  },
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var saved = localStorage.getItem("portfolio-theme");
    if (saved === "light") {
      document.documentElement.classList.add("light");
    } else if (!saved && window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      document.documentElement.classList.add("light");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${GeistMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        className="min-h-screen bg-bg font-sans text-text antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
