import React from 'react';
import styled from 'styled-components';
import SectionTitle from './SectionTitle';

const ServicesWrapper = styled.section`
  padding: 8rem 3rem 4rem;
  max-width: 1200px;
  margin: 0 auto;
  color: var(--color-text);
`;

const IntroSection = styled.div`
  text-align: center;
  margin-bottom: 6rem;
`;

const IntroText = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--color-text);
  max-width: 800px;
  margin: 0 auto;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem 2rem;
  margin-top: 4rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ServiceCard = styled.div`
  text-align: center;
  padding: 2rem;
  border: 1px solid #EAEAEA;
  border-radius: 8px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.1);
  }
`;

const ServiceTitle = styled.h3`
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 1rem;
`;

const ServiceDescription = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: #666;
`;

const services = [
  {
    id: 1,
    title: 'Architecture drawings',
    description: 'Comprehensive architectural design and detailed drawings for residential and commercial projects, ensuring functional and aesthetic excellence.'
  },
  {
    id: 2,
    title: 'Structural Engineering',
    description: 'Expert structural analysis and engineering solutions to ensure safety, stability, and compliance with building codes.'
  },
  {
    id: 3,
    title: 'Building Execution',
    description: 'End-to-end project management and construction execution, delivering high-quality results on time and within budget.'
  },
  {
    id: 4,
    title: 'Interior Design',
    description: 'Creative interior design services that transform spaces into functional, beautiful, and personalized environments.'
  },
  {
    id: 5,
    title: 'Landscape Design',
    description: 'Innovative landscape architecture and design to enhance outdoor spaces and create harmonious environments.'
  },
  {
    id: 6,
    title: '3d walkthrough',
    description: 'Immersive 3D visualization and walkthrough services to help clients visualize and experience their projects before construction.'
  }
];

const Services = () => {
  return (
    <ServicesWrapper>
      <IntroSection>
        <SectionTitle $align="center">Our Services</SectionTitle>
        <IntroText>
          At Harsoor Architects, we offer a comprehensive range of architectural and engineering services designed to bring your vision to life. From initial concept to final execution, our multidisciplinary team ensures every project meets the highest standards of quality, innovation, and functionality.
        </IntroText>
      </IntroSection>

      <ServicesGrid>
        {services.map(service => (
          <ServiceCard key={service.id}>
            <ServiceTitle>{service.title}</ServiceTitle>
            <ServiceDescription>{service.description}</ServiceDescription>
          </ServiceCard>
        ))}
      </ServicesGrid>
    </ServicesWrapper>
  );
};

export default Services;