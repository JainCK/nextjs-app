import { Anton, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata = {
  title: "AISOC - Cyber Defense Core",
  description:
    "AISOC is a highly advanced AI-powered cybersecurity platform designed to detect and manage cyber threats in under 20 seconds. Stop threats before they strike.",
  keywords: [
    "cybersecurity",
    "AI security",
    "SIEM",
    "threat detection",
    "SOC",
    "AISOC",
  ],
  openGraph: {
    title: "AISOC - Cyber Defense Core",
    description:
      "AI that detects threats in under 20 seconds. Unparalleled cybersecurity performance.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`dark ${anton.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-surface font-body-md antialiased">
        {children}
      </body>
    </html>
  );
}
