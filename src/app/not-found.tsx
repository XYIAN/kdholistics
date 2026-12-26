import ButtonLink from "@/components/ButtonLink";
import PageTop from "@/components/PageTop";

export const metadata = { title: "Page Not Found | Holistic Kas" };

export default function NotFound() {
  return (
    <PageTop title="Page Not Found" lead="The page you are looking for does not exist or has been moved.">
      <ButtonLink label="Return Home" icon="pi pi-home" href="/" />
    </PageTop>
  );
}
