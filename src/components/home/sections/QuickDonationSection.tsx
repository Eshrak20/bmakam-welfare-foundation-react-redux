
import QuickDonation from "../QuickDonation";

interface QuickDonationSectionProps {
  prefix: string;
}

export default function QuickDonationSection({
  prefix,
}: QuickDonationSectionProps) {
  return (
    <section id="quick-donation" className="relative z-10 -mt-10 pb-16 sm:-mt-12">
      <div className="mx-auto w-[calc(100%-32px)] sm:w-[calc(100%-48px)] lg:max-w-[1160px]">
        <QuickDonation prefix={prefix} />
      </div>
    </section>
  );
}
