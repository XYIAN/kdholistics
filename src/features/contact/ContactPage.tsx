import Image from "next/image";
import ButtonLink from "@/components/ButtonLink";
import { contactCopy, contactPhoto } from "@/content/contact";
import { channels, waysToReach } from "@/content/contact-details";
import { reachable } from "@/lib/channels";
import "@/styles/components/_photo-beside.scss";

export default function ContactPage() {
  return (
    <div className="photo-beside inside">
      <h1>{contactCopy.title}</h1>
      <div className="words">
        {contactCopy.text.map((paragraph) => (
          <p key={paragraph} className="lead">
            {paragraph}
          </p>
        ))}
        <div className="with-button side-by-side-buttons">
          {reachable(waysToReach, channels).map(({ channel, label, name, icon, link }, i) => (
            <ButtonLink key={channel} quiet={i > 0} label={label} about={name} icon={icon} href={link} />
          ))}
        </div>
      </div>
      <Image src={contactPhoto.src} alt={contactPhoto.alt} width={960} height={1280} priority />
    </div>
  );
}
