import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-inter", // keeping the variable name to avoid refactoring all CSS immediately, or I can rename it.
  subsets: ["latin"],
});

const space = Space_Grotesk({
  variable: "--font-outfit", // keeping the variable name mapped
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PropFirm Elite | Fondeo Institucional",
  description: "Consigue financiamiento de hasta $150k operando futuros.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning className={`${jakarta.variable} ${space.variable}`}>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
