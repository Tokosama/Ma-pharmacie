import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Outfit } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { preconnect } from "react-dom";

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
  // Ouvre les connexions dès le chargement de la page, avant que la carte démarre :
  // les premières tuiles et la liste des pharmacies arrivent plus vite
  preconnect("https://basemaps.cartocdn.com");
  // URL.canParse : une adresse relative (« /api ») est sur le même site, rien à préparer
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (apiUrl && URL.canParse(apiUrl)) {
    preconnect(new URL(apiUrl).origin, {
      crossOrigin: "anonymous", // les appels à l'API passent par fetch (CORS)
    });
  }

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
