import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import SectionTitle from './SectionTitle';

const WorksSection = styled.section`
  padding: 8rem 5%;
  text-align: center;
  background-color: var(--color-background-alt);

  @media (max-width: 768px) {
    padding: 6rem 3%;
  }

  @media (max-width: 480px) {
    padding: 4rem 2%;
  }
`;

const DescriptionText = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--color-text);
  margin: 1rem 0 2rem;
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

  @media (max-width: 768px) {
    padding: 0.9rem 2rem;
    font-size: 0.85rem;
    margin-top: 1.5rem;
  }

  @media (max-width: 480px) {
    padding: 0.8rem 1.5rem;
    font-size: 0.8rem;
    letter-spacing: 1.5px;
    margin-top: 1rem;
  }

  &:hover {
    background-color: var(--color-accent);
    color: white;
  }
`;

const BriefFeaturedWorks = () => (
    <WorksSection>
        <div className="container">
            <SectionTitle $align="center">Featured Works</SectionTitle>
            {/* Brief content or a placeholder can go here */}
            <DescriptionText>A preview of our most notable projects.</DescriptionText>
            <ExploreButton to="/completed-projects">View All Projects</ExploreButton>
        </div>
    </WorksSection>
);

export default BriefFeaturedWorks;