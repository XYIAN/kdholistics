import Card, { Cards } from "@/components/Card";
import { channels, type ChannelName } from "@/content/contact-details";
import { reachable } from "@/lib/channels";

/** Ways to reach Kas, each with a sentence. Without one, use <IconLinks>. */
export default function ChannelCards({ cards, layout }: { cards: { channel: ChannelName; text: string }[]; layout?: "pairs" }) {
  return (
    <Cards layout={layout}>
      {reachable(cards, channels).map(({ channel, name, icon, link, text }) => (
        <Card key={channel} row level={2} title={name} text={text} icon={icon} href={link} />
      ))}
    </Cards>
  );
}
