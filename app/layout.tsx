import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quickgear Bicycle Services | Singapore Bike Repair & Servicing",
  description: "Affordable, reliable bicycle servicing in Singapore. Visit our Telok Blangah workshop or book $38 islandwide doorstep pick-up and return every Mon, Wed and Fri.",
  openGraph: {
    title: "Quickgear Bicycle Services | Singapore Bike Repair & Servicing",
    description: "Honest bicycle repairs, servicing and islandwide doorstep collection in Singapore.",
    type: "website",
  },
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-SG">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
