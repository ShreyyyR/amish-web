import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const HeroSection = styled.section`
  height: 100vh;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  
  /* --- THIS IS THE UPDATED LINE --- */
  background-image: url('/static/hero.webp');
  /* --- ---------------------- --- */

  background-size: cover;
  background-position: center center;
`;

const Content = styled.div`
  z-index: 2;
  position: relative;
  padding: 3rem 4rem;

  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
  }

  @media (max-width: 480px) {
    padding: 1.5rem 1rem;
  }
`;

const MainTitle = styled.h1`
  font-family: var(--font-serif);
  font-size: 4.5rem;
  font-weight: 700;
  margin: 0;
  letter-spacing: 1px;
  color: #FFFFFF;
  text-shadow: 0 2px 15px rgba(0,0,0,0.4);

  @media (max-width: 768px) {
    font-size: 3rem;
  }

  @media (max-width: 480px) {
    font-size: 2.2rem;
    letter-spacing: 0.5px;
  }
`;

const Tagline = styled.p`
  font-size: 1rem;
  font-weight: 300;
  margin-top: 1rem;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: #FFFFFF;
  text-shadow: 0 1px 10px rgba(0,0,0,0.4);

  @media (max-width: 768px) {
    font-size: 0.9rem;
    letter-spacing: 3px;
  }

  @media (max-width: 480px) {
    font-size: 0.8rem;
    letter-spacing: 2px;
  }
`;

const ExploreButton = styled(Link)`
  display: inline-block;
  margin-top: 2.5rem;
  padding: 1rem 2.5rem;
  border: 1px solid var(--color-accent);
  background-color: var(--color-accent);
  color: white;
  text-decoration: none;
  font-size: 0.9rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  transition: background-color 0.4s ease, color 0.4s ease, transform 0.2s ease;

  @media (max-width: 768px) {
    padding: 0.9rem 2rem;
    font-size: 0.85rem;
    margin-top: 2rem;
  }

  @media (max-width: 480px) {
    padding: 0.8rem 1.5rem;
    font-size: 0.8rem;
    letter-spacing: 1.5px;
    margin-top: 1.5rem;
  }

  &:hover {
    background-color: transparent;
    color: white;
    border-color: white;
    transform: scale(1.05);
  }
`;

const Hero = () => (
  <HeroSection>
    <Content>
      <MainTitle>Harsoor Architects</MainTitle>
      <Tagline>Weaving Light, Shaping Legacy.</Tagline>
      <ExploreButton to="/about">Explore About Us</ExploreButton>
    </Content>
  </HeroSection>
);

export default Hero;