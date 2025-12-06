import styled from 'styled-components';

export const AvatarImage = styled.img`
  width: ${({ theme }) => theme.sizes.avatar};
  height: ${({ theme }) => theme.sizes.avatar};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  object-fit: cover;
`;
