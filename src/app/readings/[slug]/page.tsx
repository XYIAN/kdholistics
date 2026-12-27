import { readings } from "@/content/readings";
import ReadingPage from "@/features/readings/ReadingPage";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return readings.find((reading) => reading.slug === slug)!;
};

/** One page for each reading in src/content/readings.ts, and none for any other address. */
export const generateStaticParams = () => readings.map(({ slug }) => ({ slug }));
export const dynamicParams = false;

export async function generateMetadata(props: Props) {
  const { slug, title, text } = await find(props);
  return pageMetadata(`/readings/${slug}/`, title, text);
}

export default async function Page(props: Props) {
  return <ReadingPage reading={await find(props)} />;
}
