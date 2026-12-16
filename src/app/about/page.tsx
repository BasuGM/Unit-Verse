import { PageContainer } from "@/components/page-container";
import { catalogCounts } from "@/lib/units";

export default function AboutPage() {
  const counts = catalogCounts();
  return (
    <main id="content">
      <PageContainer className="py-8">
        <h1 className="text-page-title">About</h1>
        <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-6 text-text-secondary">
          <p>
            UnitVerse converts a measurement by keeping one canonical value and projecting it into every compatible unit. Editing any field replaces that canonical value. Display rounding never becomes the next input.
          </p>
          <p>
            The catalog currently has {counts.categories} categories and {counts.units} units. Linear, offset, reciprocal and contextual conversions use decimal arithmetic. Binary, octal and hexadecimal use exact integers.
          </p>
          <p>
            Constants come from the SI Brochure, NIST conversion guides, the IAU definitions of the astronomical unit and parsec, and the standards named on the reference page. Where a factor is exact, defined, approximate or only regional, the converter says so. Bigha is never a single universal unit. Shoe sizes and image resolution are omitted because they are not reliable scalar conversions.
          </p>
          <p>
            Dynamic and kinematic viscosity stay in separate converters, and cooking does not turn cups into grams. A negative temperature below absolute zero is rejected rather than clamped.
          </p>
          <p>
            Everything runs in the browser after the page loads. Preferences, pins and recent categories stay in local storage. There is no account and no conversion API.
          </p>
        </div>
      </PageContainer>
    </main>
  );
}
