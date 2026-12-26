import ChannelCards from "@/components/ChannelCards";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import { socialCards, socialCopy } from "@/content/social";

export default function SocialPage() {
  return (
    <>
      <PageTop title={socialCopy.title} lead={socialCopy.subtitle} />
      <Section>
        <ChannelCards cards={socialCards} />
      </Section>
    </>
  );
}
