import RevenueStreamsBlock from "../blocks/alibaba/RevenueStreamsBlock";
import TrustMechanismsBlock from "../blocks/alibaba/TrustMechanismsBlock";

export default function AlibabaModelPage({ onNavigate }) {
  return (
    <main>
      <RevenueStreamsBlock />
      <TrustMechanismsBlock onStartSimulator={onNavigate} />
    </main>
  );
}
