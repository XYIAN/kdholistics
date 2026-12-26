import ButtonLink from "@/components/ButtonLink";
import PageTop from "@/components/PageTop";
import { notFoundCopy, siteName } from "@/content/every-page";

export const metadata = { title: `${notFoundCopy.title} | ${siteName}` };

export default function NotFound() {
  return (
    <PageTop title={notFoundCopy.title} lead={notFoundCopy.text}>
      <ButtonLink label={notFoundCopy.button} icon="pi pi-home" href="/" />
    </PageTop>
  );
}
