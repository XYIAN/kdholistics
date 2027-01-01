import Image from "next/image";
import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import { readings, readingsCopy } from "@/content/readings";

export default function ReadingCards() {
  return (
    <ul className="readings">
      {readings.map(({ slug, title, price, text, photo, shop }) => (
        <li key={slug} className="rises">
          {/* The same place as the link under the text, so it is left out for the keyboard and screen readers. */}
          <Link href={`/readings/${slug}`} className="photo" tabIndex={-1} aria-hidden="true">
            <Image src={photo.src} alt="" width={860} height={860} />
          </Link>
          <h3>{title}</h3>
          <p className="price">{price}</p>
          <p>{text}</p>
          <Link href={`/readings/${slug}`} className="details">
            {readingsCopy.details}
            <span className="only-heard">: {title}</span>
          </Link>
          <ButtonLink label={readingsCopy.button} about={title} href={shop} opens={readingsCopy.shopOpens} />
        </li>
      ))}
    </ul>
  );
}
