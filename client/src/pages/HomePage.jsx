import HeroBlock from "../blocks/home/HeroBlock";
import ProblemGoalBlock from "../blocks/home/ProblemGoalBlock";
import AnimatedCountersBlock from "../blocks/home/AnimatedCountersBlock";
import NavigationCardsBlock from "../blocks/home/NavigationCardsBlock";

export default function HomePage({ onNavigate }) {
  return (
    <main>
      <HeroBlock onStartResearch={() => onNavigate("theory")} />
      <ProblemGoalBlock />
      <AnimatedCountersBlock />
      <NavigationCardsBlock onNavigate={onNavigate} />
    </main>
  );
}
