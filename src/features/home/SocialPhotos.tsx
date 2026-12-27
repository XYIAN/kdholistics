import Image from "next/image";
import ButtonLink from "@/components/ButtonLink";
import Section from "@/components/Section";
import { type Channel, channels } from "@/content/contact-details";
import { homeCopy } from "@/content/home";
import { siteImages } from "@/content/images";

export default function SocialPhotos() {
  const { name, link }: Channel = channels.instagram;
  return (
    <Section centred heading={homeCopy.socialHeading}>
      <ul className="social-photos">
        {siteImages.social.map(({ src, alt }) => (
          <li key={src}>
            <Image src={src} alt={alt} width={640} height={800} />
          </li>
        ))}
      </ul>
      {link && (
        <div className="with-button">
          <ButtonLink label={homeCopy.socialButton} about={name} href={link} />
        </div>
      )}
    </Section>
  );
}
