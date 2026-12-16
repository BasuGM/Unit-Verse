import Link from "next/link";
import { PageContainer } from "@/components/page-container";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border">
      <PageContainer className="flex flex-col gap-2 py-4 text-[13px] text-text-tertiary sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:py-0">
        <p>Every equivalent measurement, in one place.</p>
        <nav className="flex items-center gap-4">
          <Link href="/reference" className="hover:text-text-secondary">Reference</Link>
          <Link href="/about" className="hover:text-text-secondary">About</Link>
        </nav>
      </PageContainer>
    </footer>
  );
}
