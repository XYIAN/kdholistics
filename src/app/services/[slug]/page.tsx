import { servicePages } from "@/content/services";
import ServicePage from "@/features/services/ServicePage";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return servicePages.find((service) => service.slug === slug)!;
};

/** One page for each service in src/content/services.ts, and none for any other address. */
export const generateStaticParams = () => servicePages.map(({ slug }) => ({ slug }));
export const dynamicParams = false;

export async function generateMetadata(props: Props) {
  const { slug, title, tagline } = await find(props);
  return pageMetadata(`/services/${slug}/`, title, tagline);
}

export default async function Page(props: Props) {
  return <ServicePage content={await find(props)} />;
}
