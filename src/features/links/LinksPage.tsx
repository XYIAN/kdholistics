import ChannelCards from "@/components/ChannelCards";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import { siteImages } from "@/content/images";
import { linkCards, linksCopy } from "@/content/links";

export default function LinksPage() {
  return (
    <>
      <PageTop title={linksCopy.title} lead={linksCopy.tagline} picture={siteImages.logo} round />
      <Section>
        <ChannelCards cards={linkCards} layout="pairs" />
      </Section>
    </>
  );
}
