import Image from "next/image";
import ButtonLink from "@/components/ButtonLink";
import Section from "@/components/Section";
import { channels } from "@/content/contact-details";
import { homeCopy } from "@/content/home";
import { siteImages } from "@/content/images";

export default function SocialPhotos() {
  return (
    <Section centred heading={homeCopy.socialHeading}>
      <ul className="social-photos">
        {siteImages.social.map(({ src, alt }) => (
          <li key={src}>
            <Image src={src} alt={alt} width={640} height={800} />
          </li>
        ))}
      </ul>
      <div className="with-button">
        <ButtonLink label={homeCopy.socialButton} about={channels.instagram.name} href={channels.instagram.link} />
      </div>
    </Section>
  );
}
