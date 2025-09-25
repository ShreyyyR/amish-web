import React from 'react';
import styled from 'styled-components';
import SectionTitle from '../components/SectionTitle';

const PageWrapper = styled.div`
  padding-top: 120px; /* Account for fixed header */
  min-height: 100vh;
  background-color: var(--color-background);
`;

const ProjectsSection = styled.section`
  padding: 4rem 5%;
  max-width: 1400px;
  margin: 0 auto;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-top: 3rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProjectCard = styled.div`
  background: white;
  border: 1px solid #EAEAEA;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  }
`;

const ProjectImage = styled.div`
  width: 100%;
  height: 250px;
  background: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  font-size: 0.9rem;
  font-weight: 400;
  letter-spacing: 1px;
  text-transform: uppercase;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 60px;
    height: 60px;
    background: #ddd;
    border-radius: 50%;
    opacity: 0.5;
  }

  &::after {
    content: '📷';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 1.5rem;
  }
`;

const ProjectInfo = styled.div`
  padding: 1.5rem;
`;

const ProjectTitle = styled.h3`
  font-family: var(--font-serif);
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0 0 0.5rem 0;
  color: var(--color-text);
`;

const ProjectLocation = styled.p`
  font-size: 0.9rem;
  color: #666;
  margin: 0 0 0.5rem 0;
  font-weight: 400;
`;

const ProjectStatus = styled.span`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background-color: #28a745;
  color: white;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  border-radius: 4px;
`;

const ProjectDescription = styled.p`
  font-size: 0.85rem;
  line-height: 1.6;
  color: #777;
  margin: 0.75rem 0 0 0;
`;

const CompletedProjectsPage = () => {
  // Completed projects data
  const completedProjects = [
    {
      id: 1,
      title: "CENTURY ETHOS",
      location: "Interior Design Project",
      description: "Luxurious interior design featuring decorative paneling and traditional Indian lighting elements.",
      status: "Completed"
    },
    {
      id: 2,
      title: "SEEMA RESIDENCE",
      location: "Residential Project",
      description: "Elegant residential interior with sophisticated entryway design and decorative elements.",
      status: "Completed"
    },
    {
      id: 3,
      title: "BHEEM RAO PATIL",
      location: "Residential Project",
      description: "Modern living space with entertainment setup, white furniture, and statement lighting.",
      status: "Completed"
    },
    {
      id: 4,
      title: "APRAMEYAH",
      location: "Commercial Project",
      description: "Multi-story commercial building with contemporary architecture and modern construction techniques.",
      status: "Completed"
    },
    {
      id: 5,
      title: "BRICK-OUT RESIDENCE",
      location: "Residential Project",
      description: "Contemporary residential design featuring distinctive brick facade and large dark-framed windows.",
      status: "Completed"
    },
    {
      id: 6,
      title: "IMPRESSION DENTAL CLINIC",
      location: "Healthcare Project",
      description: "Modern dental clinic with commercial space integration and contemporary healthcare design.",
      status: "Completed"
    }
  ];

  return (
    <PageWrapper>
      <ProjectsSection>
        <SectionTitle $align="center">Completed Projects</SectionTitle>
        <ProjectsGrid>
          {completedProjects.map((project) => (
            <ProjectCard key={project.id}>
              <ProjectImage>
                Project Photo
              </ProjectImage>
              <ProjectInfo>
                <ProjectTitle>{project.title}</ProjectTitle>
                <ProjectLocation>{project.location}</ProjectLocation>
                <ProjectStatus>{project.status}</ProjectStatus>
                <ProjectDescription>{project.description}</ProjectDescription>
              </ProjectInfo>
            </ProjectCard>
          ))}
        </ProjectsGrid>
      </ProjectsSection>
    </PageWrapper>
  );
};

export default CompletedProjectsPage; 