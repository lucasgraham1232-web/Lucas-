import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Scale Your Coaching Business with Challenge Funnels | Convert & Nurture at Scale",
  description: "We help coaches sell one-to-many through challenge funnels. Convert and nurture leads at scale so you can have more time and freedom in your business.",
  keywords: "challenge funnels, coaching business, scale coaching, funnel agency, lead nurturing, coaching funnels",
  openGraph: {
    title: "Scale Your Coaching Business with Challenge Funnels",
    description: "Convert and nurture leads at scale. More clients, less manual work.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
