import Link from "next/link";
import { PageContainer } from "@/components/page-container";

export default function NotFound() {
  return (
    <main id="content">
      <PageContainer className="py-16">
        <h1 className="text-page-title">Page not found</h1>
        <p className="mt-2 text-[15px] text-text-secondary">That measurement is not in the catalog.</p>
        <Link href="/" className="mt-6 inline-flex h-8 items-center rounded-sm bg-brand px-3 text-[13px] font-medium text-white">
          All measurements
        </Link>
      </PageContainer>
    </main>
  );
}
