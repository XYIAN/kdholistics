import Image from "next/image";
import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import CheckList from "@/components/CheckList";
import { type Reading, readingsCopy } from "@/content/readings";

export default function ReadingPage({ reading }: { reading: Reading }) {
  const { title, price, text, more, includes, photo, shop } = reading;
  return (
    <article className="reading-page inside">
      <Link href="/#readings" className="back">
        <i className="pi pi-arrow-left" aria-hidden="true" />
        {readingsCopy.heading}
      </Link>
      <Image src={photo.src} alt={photo.alt} width={860} height={860} priority />
      <div>
        <h1>{title}</h1>
        <p className="price">{price}</p>
        <p className="lead">{text}</p>
        {more && <p>{more}</p>}
        <h2>{readingsCopy.includes}</h2>
        <CheckList items={includes} />
        <div className="with-button">
          <ButtonLink label={readingsCopy.button} href={shop} opens={readingsCopy.shopOpens} />
        </div>
        <div className="delivery">
          {readingsCopy.delivery.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
