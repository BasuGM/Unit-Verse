import { Directory } from "@/components/directory/directory";
import { PageContainer } from "@/components/page-container";

export default function HomePage() {
  return (
    <main id="content">
      <PageContainer>
        <Directory />
      </PageContainer>
    </main>
  );
}
