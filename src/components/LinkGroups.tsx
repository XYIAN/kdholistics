import Card, { Cards } from "@/components/Card";
import LinkFeature from "@/components/LinkFeature";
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

const looks: Record<LinkLook, React.ComponentType<{ links: ShownLink[] }>> = { cards: LinkCards, rows: LinkRows, icons: LinkIcons, featured: LinkFeature };

/** Links in groups, each with a look of its own. A group without a link is left out. */
export default function LinkGroups({ groups }: { groups: LinkGroup[] }) {
  return groups.map(({ heading, look, text, band, links }) => {
    const Look = looks[look];
    const shown = withAddress(links, channels);
    return (
      shown.length > 0 && (
        <Section key={heading} heading={heading} text={text} band={band}>
          <Look links={shown} />
        </Section>
      )
    );
  });
}
