
import QuickDonation from "../QuickDonation";

interface QuickDonationSectionProps {
  prefix: string;
}

export default function QuickDonationSection({
  prefix,
}: QuickDonationSectionProps) {
  return (
    <section className="relative z-10 -mt-10 pb-16 sm:-mt-12">
      <div className="home-container">
        <QuickDonation prefix={prefix} />
      </div>
    </section>
  );
}
