import "./globals.css";
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import ThemeProvider from "./providers/ThemeProvider";
import CircuitBackground from "./components/CircuitBackground";

const display = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const body = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata = {
  metadataBase: new URL("https://finnh.vercel.app"),
  title: "Finn Huynh — Software Engineer, Integrations",
  description:
    "Finn Huynh builds Python integrations connecting enterprise ITSM and security platforms, with a full-stack web development background.",
  openGraph: {
    title: "Finn Huynh — Software Engineer, Integrations",
    description:
      "Python integrations for enterprise ITSM and security platforms.",
    url: "https://finnh.vercel.app/",
    siteName: "Finn Huynh",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Finn Huynh — Software Engineer, Integrations",
    description:
      "Python integrations for enterprise ITSM and security platforms.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="font-sans text-ink antialiased">
        <ThemeProvider>
          <CircuitBackground />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
