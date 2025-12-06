import { AvatarImage } from './Avatar.styles';

interface AvatarProps {
  src: string;
  alt?: string;
}

export const Avatar = ({ src, alt = 'User avatar' }: AvatarProps) => {
  return <AvatarImage src={src} alt={alt} />;
};
