import "./globals.css";
import ThemeToggle from "./ThemeToggle";
import { Analytics } from "@vercel/analytics/next";
import { Inter, JetBrains_Mono } from "next/font/google";

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const title = "Trac (Finn) Huynh";
const description =
  "AI automation, API integrations and technical consulting. Integration engineer at Armis, a ServiceNow company.";

export const metadata = {
  metadataBase: new URL("https://finnh.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://finnh.vercel.app/",
    siteName: "Trac (Finn) Huynh",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Theme follows the visitor's clock (dark 7pm to 7am); the toggle is never saved, so every load starts from the clock. Runs before paint, so no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var h=new Date().getHours();if(h>=19||h<7)document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans text-ink antialiased">
        <ThemeToggle />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
