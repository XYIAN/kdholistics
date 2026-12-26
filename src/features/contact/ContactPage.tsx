import Image from "next/image";
import ButtonLink from "@/components/ButtonLink";
import { contactCopy, contactPhoto } from "@/content/contact";
import { channels, emailAddress } from "@/content/contact-details";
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
          <ButtonLink label={emailAddress} icon={channels.email.icon} href={channels.email.link} />
          <ButtonLink quiet label={contactCopy.instagramName} about={channels.instagram.name} icon={channels.instagram.icon} href={channels.instagram.link} />
        </div>
      </div>
      <Image src={contactPhoto.src} alt={contactPhoto.alt} width={960} height={1280} priority />
    </div>
  );
}
