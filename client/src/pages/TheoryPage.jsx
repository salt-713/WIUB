import ComparisonMatrixBlock from "../blocks/theory/ComparisonMatrixBlock";
import SupplyChainImpactBlock from "../blocks/theory/SupplyChainImpactBlock";

export default function TheoryPage({ onNavigate }) {
  return (
    <main>
      <ComparisonMatrixBlock />
      <SupplyChainImpactBlock onNextPage={onNavigate} />
    </main>
  );
}
