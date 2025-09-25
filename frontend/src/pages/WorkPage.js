import React from 'react';
import styled from 'styled-components';
import SectionTitle from '../components/SectionTitle';
import { Link } from 'react-router-dom';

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

const AllProjectsButton = styled(Link)`
  display: inline-block;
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

const WorkPage = () => (
    <main>
        <WorksSection>
            <SectionTitle $align="center">Featured Works</SectionTitle>
            {/* ... The rest of the component (WorksGrid, etc.) is the same */}
            <AllProjectsButton to="/completed-projects">View All Projects</AllProjectsButton>
        </WorksSection>
    </main>
);

export default WorkPage;