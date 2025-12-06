import styled from 'styled-components';

export const TagContainer = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center; 
    // 0.625rem или 10px не вписывается в кратные 4px отступов, в реальном проекте я бы обсудил с дизайнером
    // возможность использовать кратные 4 значения, здесь оставим пока так для соответствия макету
  padding: ${({ theme }) => theme.spacing.xs} 0.625rem;
  background-color: ${({ theme }) => theme.colors.background.tagPink};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.typography.fontSize.body};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text.muted};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.tight};
  white-space: nowrap;
`;
