import styled from 'styled-components';

const SectionTitle = styled.h2`
  font-family: var(--font-serif);
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 4rem;
  padding-bottom: 1rem;
  position: relative;
  color: var(--color-text);
  text-align: ${props => props.$align || 'left'}; /* Default to left, allow center */

  @media (max-width: 768px) {
    font-size: 2rem;
    margin-bottom: 3rem;
  }

  @media (max-width: 480px) {
    font-size: 1.8rem;
    margin-bottom: 2.5rem;
  }

  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    /* Center the underline if the text is centered */
    left: ${props => props.$align === 'center' ? '50%' : '0'};
    transform: ${props => props.$align === 'center' ? 'translateX(-50%)' : 'none'};
    width: 50px;
    height: 2px;
    background-color: var(--color-accent);

    @media (max-width: 480px) {
      width: 40px;
    }
  }
`;

export default SectionTitle;