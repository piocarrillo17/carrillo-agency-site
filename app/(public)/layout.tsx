import "./legal-accessibility.css";
import "./refresh.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import LocaleScope from "@/components/LocaleScope";
import StickyContactBar from "@/components/StickyContactBar";
import { LocalBusinessJsonLd } from "@/components/SitePieces";
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <LocaleScope>
      <Nav />
      {children}
      <Footer />
      <StickyContactBar />
      <LocalBusinessJsonLd />
      <SpeedInsights />
    </LocaleScope>
  );
}
