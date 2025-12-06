import { AvatarStack } from '../AvatarStack';
import { Tag } from '../Tag';
import {
  CardContainer,
  CardTitle,
  CardDescription,
  TagsContainer,
} from './Card.styles';

interface CardProps {
  title: string;
  description?: string;
  avatars?: string[];
  tags?: string[];
}

export const Card = ({ title, description, avatars, tags }: CardProps) => {
  return (
    <CardContainer>
      {avatars && avatars.length > 0 && <AvatarStack avatars={avatars} />}
      <CardTitle>{title}</CardTitle>
      {description && <CardDescription>{description}</CardDescription>}
      {tags && tags.length > 0 && (
        <TagsContainer>
          {tags.map((tag, index) => (
            <Tag key={index}>{tag}</Tag>
          ))}
        </TagsContainer>
      )}
    </CardContainer>
  );
};
