import { Avatar } from '../Avatar';
import { AvatarStackContainer } from './AvatarStack.styles';

interface AvatarStackProps {
  avatars: string[];
}

export const AvatarStack = ({ avatars }: AvatarStackProps) => {
  return (
    <AvatarStackContainer>
      {avatars.map((src, index) => (
        <Avatar key={index} src={src} />
      ))}
    </AvatarStackContainer>
  );
};
