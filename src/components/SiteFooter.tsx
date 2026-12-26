import MenuLinks from "@/components/MenuLinks";
import MotionButton from "@/components/MotionButton";
import ThemePicker from "@/components/ThemePicker";
import { homeCopy } from "@/content/home";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="inside">
        <div>
          <p>
            {homeCopy.title}. {homeCopy.line2}.
          </p>
          <nav id="footer-menu" aria-label="Footer">
            <MenuLinks />
          </nav>
        </div>
        <div className="choices">
          <ThemePicker />
          <MotionButton />
        </div>
      </div>
    </footer>
  );
}
