import React from 'react';
import styled from 'styled-components';
import SectionTitle from './SectionTitle'; // Import the reusable title

const ManifestoSection = styled.section`
  padding: 8rem 5%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 5rem;
  align-items: center;
  background-color: var(--color-background);
`;

const ImageContainer = styled.div`
  width: 100%;
  height: 600px;
  overflow: hidden;
`;

const StyledImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const TextContent = styled.div`
  max-width: 500px;
`;

const Paragraph = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  font-weight: 300;
  text-align: justify;
`;



const Manifesto = () => (
  <ManifestoSection id="about">
    <ImageContainer>
      <StyledImage src="https://images.unsplash.com/photo-1581351722455-c3c23c1a8070?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600" alt="Architectural detail showing light and shadow"/>
    </ImageContainer>
    <TextContent>
      <SectionTitle>Why Us?</SectionTitle>
      <Paragraph>
        We are one of the best architectural firms, with the best architects in the field providing wonderful results for our projects. We deliver excellent results, encourage client's satisfaction, target on achieving your dream come true, and we are always a trust worthy partner.
      </Paragraph>
    </TextContent>
  </ManifestoSection>
);

export default Manifesto;