import { TagContainer } from './Tag.styles';

interface TagProps {
  children: React.ReactNode;
}

export const Tag = ({ children }: TagProps) => {
  return <TagContainer>{children}</TagContainer>;
};
