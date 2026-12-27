import Image from "next/image";
import ButtonLink from "@/components/ButtonLink";
import { homeCopy } from "@/content/home";
import { siteImages } from "@/content/images";

export default function HeartBehind() {
  const { src, alt } = siteImages.heart;
  return (
    <section className="section band">
      <div className="heart inside">
        <Image src={src} alt={alt} width={1200} height={800} className="rises" />
        <div className="rises">
          <h2>{homeCopy.heartHeading}</h2>
          <p className="lead">{homeCopy.heartText}</p>
          <div className="with-button">
            <ButtonLink quiet label={homeCopy.heartButton} about={homeCopy.heartHeading} href="/about" />
          </div>
        </div>
      </div>
    </section>
  );
}
