import { Label } from '../Label';
import { Card } from '../Card';
import { LaneContainer } from './Lane.styles';

interface CardData {
  title: string;
  description?: string;
  avatars?: string[];
  tags?: string[];
}

interface LaneProps {
  label: string;
  cards: CardData[];
}

export const Lane = ({ label, cards }: LaneProps) => {
  return (
    <LaneContainer>
      <Label>{label}</Label>
      {cards.map((card, index) => (
        <Card
          key={index}
          title={card.title}
          description={card.description}
          avatars={card.avatars}
          tags={card.tags}
        />
      ))}
    </LaneContainer>
  );
};
