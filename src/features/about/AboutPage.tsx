import Image from "next/image";
import { Fragment } from "react";
import ButtonLink from "@/components/ButtonLink";
import Section from "@/components/Section";
import { aboutContact, aboutCopy, aboutParts, aboutPhoto } from "@/content/about";
import { channels, waysToReach } from "@/content/contact-details";
import { reachable } from "@/lib/channels";
import "@/styles/components/_photo-beside.scss";

/** "work *with* them": what stands between stars is slanted. */
const withEmphasis = (text: string) => text.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));

export default function AboutPage() {
  return (
    <>
      <div className="photo-beside inside">
        <h1>{aboutCopy.title}</h1>
        <Image src={aboutPhoto.src} alt={aboutPhoto.alt} width={1120} height={1313} priority />
        <div className="words">
          {aboutParts.map(({ heading, text, photo }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              {text.map((paragraph, i) => (
                <Fragment key={paragraph}>
                  {i === 1 && photo && (
                    <Image className="portrait" src={photo.src} alt={photo.alt} width={800} height={1000} />
                  )}
                  <p>{withEmphasis(paragraph)}</p>
                </Fragment>
              ))}
            </section>
          ))}
        </div>
      </div>
      <Section band sideBySide heading={aboutContact.heading} text={aboutContact.text}>
        <div className="with-button side-by-side-buttons">
          {reachable(waysToReach, channels).map(({ channel, label, name, icon, link }, i) => (
            <ButtonLink key={channel} quiet={i > 0} label={label} about={name} icon={icon} href={link} />
          ))}
        </div>
      </Section>
    </>
  );
}
