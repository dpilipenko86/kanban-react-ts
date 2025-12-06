import { Lane } from '../Lane';
import {
  BoardWrapper,
  BoardHeader,
  BoardTitle,
  BoardDescription,
  BoardContainer,
} from './Board.styles';

interface CardData {
  title: string;
  description?: string;
  avatars?: string[];
  tags?: string[];
}

interface LaneData {
  label: string;
  cards: CardData[];
}

interface BoardProps {
  title: string;
  description: string;
  lanes: LaneData[];
}

export const Board = ({ title, description, lanes }: BoardProps) => {
  return (
    <BoardWrapper>
      <BoardHeader>
        <BoardTitle>{title}</BoardTitle>
        <BoardDescription>{description}</BoardDescription>
      </BoardHeader>
      <BoardContainer>
        {lanes.map((lane, index) => (
          <Lane key={index} label={lane.label} cards={lane.cards} />
        ))}
      </BoardContainer>
    </BoardWrapper>
  );
};
