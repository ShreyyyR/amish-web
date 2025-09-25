import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import SectionTitle from './SectionTitle'; // Import the reusable title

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

// ... other styled-components like WorksGrid, ProjectCard are the same ...

const AllProjectsButton = styled(Link)`
  display: inline-block;
  padding: 1rem 2.5rem;
  /* MAROON is now visible by default */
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
  }

  @media (max-width: 480px) {
    padding: 0.8rem 1.5rem;
    font-size: 0.8rem;
    letter-spacing: 1.5px;
  }

  &:hover {
    background-color: var(--color-accent);
    color: white;
  }
`;

// ... Project data ...

const FeaturedWorks = () => (
    <WorksSection id="work">
        {/* The align="center" prop will center the title and its underline */}
        <SectionTitle $align="center">Our Services</SectionTitle>
        {/* ... The rest of the component (WorksGrid, etc.) is the same */}
        <AllProjectsButton to="/completed-projects">View All Projects</AllProjectsButton>
    </WorksSection>
);

export default FeaturedWorks;