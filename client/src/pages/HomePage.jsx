import HeroBlock from "../blocks/home/HeroBlock";
import AnimatedCountersBlock from "../blocks/home/AnimatedCountersBlock";
import ProblemGoalBlock from "../blocks/home/ProblemGoalBlock";
import NavigationCardsBlock from "../blocks/home/NavigationCardsBlock";

export default function HomePage({ onNavigate }) {
  return (
    <div>
      <HeroBlock onNavigate={onNavigate} />
      <AnimatedCountersBlock />
      <ProblemGoalBlock />
      <NavigationCardsBlock onNavigate={onNavigate} />
    </div>
  );
}
