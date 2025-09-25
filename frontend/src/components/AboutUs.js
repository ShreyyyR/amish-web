import React from 'react';
import styled from 'styled-components';
import SectionTitle from './SectionTitle'; // Assuming SectionTitle.js is in the same directory or accessible via path

const AboutUsWrapper = styled.section`
  padding: 8rem 0 4rem; /* Top padding to clear fixed header */
  color: var(--color-text); /* Default text color */
`;

const IntroSection = styled.div`
  text-align: center;
  margin-bottom: 6rem; /* Spacing below the intro section */
`;

const IntroText = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--color-text);
  max-width: 800px; /* Limit text width for readability */
  margin: 0 auto; /* Center the text block */
`;

const TeamSection = styled.div`
  margin-top: 6rem; /* Spacing above the team section */
  text-align: center; /* For the "Meet Our Team" title */
`;

const EmployeeGrid = styled.div`
  margin-top: 4rem; /* Spacing below the team title */
`;

const EmployeeCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const EmployeeImageContainer = styled.div`
  width: 180px; /* Fixed size for images */
  height: 180px;
  border-radius: 50%; /* Circular images */
  overflow: hidden;
  margin-bottom: 1.5rem;
  border: 3px solid var(--color-accent); /* Accent border around image */
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease; /* Smooth transition for hover */

  &:hover {
    transform: translateY(-5px); /* Lift effect on hover */
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
  }
`;

const EmployeeImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover; /* Ensure image covers the container without distortion */
`;

const EmployeeName = styled.h3`
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 0.5rem;
`;

const EmployeeTitle = styled.p`
  font-size: 0.95rem;
  font-weight: 400;
  color: #555; /* A slightly softer color for titles */
`;

// Actual team members from Harsoor Architects website
const employees = [
  { id: 1, name: 'BASAVARAJ HARSOOR', title: 'Founder & Lead Architect', image: '/static/images/team/basavaraj-harsoor.jpg' },
  { id: 2, name: 'SIDDALING MANTHALE', title: 'Architect', image: '/static/images/team/siddaling-manthale.jpg' },
  { id: 3, name: 'GURURAJ', title: 'Civil Engineer', image: '/static/images/team/gururaj.jpg' },
  { id: 4, name: 'ARUNKUMAR', title: 'Civil Engineer', image: '/static/images/team/arunkumar.jpg' },
  { id: 5, name: 'MEDESH', title: 'Civil Engineer', image: '/static/images/team/medesh.jpg' },
  { id: 6, name: 'ARJUNAPPA', title: 'Civil Engineer', image: '/static/images/team/arjunappa.jpg' },
  { id: 7, name: 'NAGAVENI', title: 'Architect', image: '/static/images/team/nagaveni.jpg' },
  { id: 8, name: 'HARSHA SHILLIN', title: 'Interior designer', image: '/static/images/team/harsha-shillin.jpg' },
  { id: 9, name: 'ASHOK', title: 'Office Staff', image: '/static/images/team/ashok.jpg' },
];

const AboutUs = () => {
  return (
    <AboutUsWrapper>
      <div className="container">
        <IntroSection>
          <SectionTitle $align="center">About Harsoor Architects</SectionTitle>
          <IntroText>
            At HARSOOR ARCHITECTS, we blend innovative design with expert construction to create spaces that inspire and endure. As a multidisciplinary architectural firm, we specialize in delivering customized solutions that reflect identity, culture, and purpose.
            <br /><br />
            With a collaborative team of architects and engineers, we guide each project from concept to completion—ensuring seamless integration of design and execution. Our portfolio spans residential, commercial, and institutional projects, all marked by attention to detail, design excellence, and lasting quality.
            <br /><br />
            Driven by passion and precision, we craft environments that enrich lives and shape communities. Discover how we bring visions to life through timeless architecture and expert project management.
          </IntroText>
        </IntroSection>

        <TeamSection>
          <SectionTitle $align="center">Meet Our Team</SectionTitle>
          <EmployeeGrid className="row">
            {employees.map(employee => (
              <div key={employee.id} className="col-lg-4 col-md-6 mb-4">
                <EmployeeCard>
                  <EmployeeImageContainer>
                    {/*
                      IMPORTANT: Images are now in static/ folder, copied to public/static/ during build.
                    */}
                    <EmployeeImage src={employee.image} alt={employee.name} loading="lazy" />
                  </EmployeeImageContainer>
                  <EmployeeName>{employee.name}</EmployeeName>
                  <EmployeeTitle>{employee.title}</EmployeeTitle>
                </EmployeeCard>
              </div>
            ))}
          </EmployeeGrid>
        </TeamSection>
      </div>
    </AboutUsWrapper>
  );
};

export default AboutUs;