import Card, { Cards } from "@/components/Card";
import { channels, type ChannelName } from "@/content/contact-details";

/** Ways to reach Kas, each with a sentence. Without one, use <IconLinks>. */
export default function ChannelCards({ cards, layout }: { cards: { channel: ChannelName; text: string }[]; layout?: "pairs" }) {
  return (
    <Cards layout={layout}>
      {cards.map(({ channel, text }) => {
        const { name, icon, link } = channels[channel];
        return <Card key={channel} row level={2} title={name} text={text} icon={icon} href={link} />;
      })}
    </Cards>
  );
}
