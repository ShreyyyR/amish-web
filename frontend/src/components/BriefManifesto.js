import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import SectionTitle from './SectionTitle';

const ManifestoSection = styled.section`
  padding: 8rem 5%;
  background-color: var(--color-background);

  @media (max-width: 768px) {
    padding: 4rem 5%;
  }
`;

const TextContent = styled.div`
  max-width: 500px;
`;

const Paragraph = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  font-weight: 300;
`;

const ExploreButton = styled(Link)`
  display: inline-block;
  margin-top: 2rem;
  padding: 1rem 2.5rem;
  border: 1px solid var(--color-accent);
  color: var(--color-accent);
  background: transparent;
  text-decoration: none;
  font-size: 0.9rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  transition: background-color 0.3s ease, color 0.3s ease;

  &:hover {
    background-color: var(--color-accent);
    color: white;
  }
`;

const BriefManifesto = () => (
  <ManifestoSection>
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-6">
          <TextContent>
            <SectionTitle>Our Manifesto</SectionTitle>
            <Paragraph>
              At Harsoor Architects, we believe that architecture is more than a structure; it is the physical manifestation of a vision. We sculpt spaces that are not only seen but felt...
            </Paragraph>
            <ExploreButton to="/about">Explore About Us</ExploreButton>
          </TextContent>
        </div>
        <div className="col-lg-6">
          {/* Placeholder for image or content */}
        </div>
      </div>
    </div>
  </ManifestoSection>
);

export default BriefManifesto;