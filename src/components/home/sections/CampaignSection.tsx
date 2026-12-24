
import HomeCampaigns from "../HomeCampaigns";

interface CampaignSectionProps {
  prefix: string;
}

export default function CampaignSection({
  prefix,
}: CampaignSectionProps) {
  return <HomeCampaigns prefix={prefix} />;
}
