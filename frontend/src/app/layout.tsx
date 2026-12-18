import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Outfit } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ma Pharmacie de Garde | Pharmacies ouvertes et de garde au Bénin",
  description:
    "Trouvez en quelques secondes les pharmacies ouvertes et de garde autour de vous. Cartographie interactive, géolocalisation et itinéraire vers la pharmacie la plus proche à Cotonou, Calavi et partout au Bénin.",
};
export const viewport: Viewport = {
  viewportFit: "cover",
    themeColor: "#f9f7f2", // beige de ta carte, à ajuster

};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${barlowCondensed.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
