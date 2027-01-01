import Card, { Cards } from "@/components/Card";
import LinkButtons from "@/components/LinkButtons";
import LinkFeature from "@/components/LinkFeature";
import LinkFold from "@/components/LinkFold";
import LinkIcons from "@/components/LinkIcons";
import LinkRows from "@/components/LinkRows";
import Section from "@/components/Section";
import { channels } from "@/content/contact-details";
import type { LinkGroup, LinkLook } from "@/content/links";
import { withAddress, type ShownLink } from "@/lib/links";

const LinkCards = ({ links }: { links: ShownLink[] }) => (
  <Cards layout="pairs">
    {links.map(({ label, link, text, icon }) => (
      <Card key={link} row title={label} text={text} icon={icon} href={link} />
    ))}
  </Cards>
);

const looks: Record<Exclude<LinkLook, "folded">, React.ComponentType<{ links: ShownLink[] }>> = {
  buttons: LinkButtons,
  cards: LinkCards,
  rows: LinkRows,
  icons: LinkIcons,
  featured: LinkFeature,
};

/** Links in groups, each with a look of its own. A group without a link is left out. */
export default function LinkGroups({ groups }: { groups: LinkGroup[] }) {
  return groups.map(({ heading, look, text, band, links }) => {
    const shown = withAddress(links, channels);
    if (!shown.length) return null;
    // Here the heading is what opens the group.
    if (look === "folded")
      return (
        <Section key={heading} band={band}>
          <LinkFold heading={heading} text={text} links={shown} />
        </Section>
      );
    const Look = looks[look];
    return (
      <Section key={heading} heading={heading} text={text} band={band}>
        <Look links={shown} />
      </Section>
    );
  });
}
