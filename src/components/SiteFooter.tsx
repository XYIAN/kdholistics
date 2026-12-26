import MenuLinks from "@/components/MenuLinks";
import MotionButton from "@/components/MotionButton";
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
        <MotionButton />
      </div>
    </footer>
  );
}
