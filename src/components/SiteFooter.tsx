import MenuLinks from "@/components/MenuLinks";
import MotionButton from "@/components/MotionButton";
import QuoteOfTheDay from "@/components/QuoteOfTheDay";
import { siteName } from "@/content/every-page";
import { footerItems } from "@/content/menu";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="inside">
        <div>
          <p>{siteName}</p>
          <nav aria-label="Footer">
            <MenuLinks items={footerItems} />
          </nav>
        </div>
        <div className="side-by-side-buttons">
          <QuoteOfTheDay />
          <MotionButton />
        </div>
      </div>
    </footer>
  );
}
