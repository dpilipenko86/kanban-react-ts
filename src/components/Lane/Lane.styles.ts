import styled from 'styled-components';

export const LaneContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  height: fit-content;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md};
  background-color: ${({ theme }) => theme.colors.background.lane};
  border-radius: ${({ theme }) => theme.borderRadius.md};
`;
