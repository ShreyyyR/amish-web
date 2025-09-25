import React from 'react';
import styled from 'styled-components';
import { NavLink as Link } from 'react-router-dom';
// Import icons from react-icons. We'll use Font Awesome (fa) for this example.
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const FooterWrapper = styled.footer`
  background-color: var(--color-text); /* Dark background for contrast */
  color: #FFFFFF; /* White text on dark background */
  padding: 4rem 3rem; /* Consistent padding with Header and Hero */
  border-top: 1px solid rgba(255, 255, 255, 0.1); /* Subtle top border */
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 2.5rem; /* Spacing between sections */

  @media (max-width: 768px) {
    padding: 3rem 1.5rem;
    gap: 2rem;
  }

  @media (max-width: 480px) {
    padding: 2.5rem 1rem;
    gap: 1.5rem;
  }
`;

const FooterContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2.5rem;
  width: 100%;
`;

const FooterLogo = styled(Link)`
  font-family: var(--font-serif);
  font-size: 1.8rem; /* Slightly larger than Header logo */
  font-weight: 700;
  color: #FFFFFF;
  text-decoration: none;
  margin-bottom: 1rem;
  transition: color 0.3s ease;

  @media (max-width: 768px) {
    font-size: 1.6rem;
  }

  @media (max-width: 480px) {
    font-size: 1.4rem;
    margin-bottom: 0.5rem;
  }

  &:hover {
    color: var(--color-accent); /* Accent color on hover */
  }
`;

const FooterNav = styled.nav`
  display: flex;
  flex-wrap: wrap; /* Allow wrapping on smaller screens */
  justify-content: center;
  gap: 2.5rem; /* Consistent gap with Header Nav */

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`;

const FooterNavLink = styled(Link)`
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 400;
  letter-spacing: 1px;
  position: relative;
  padding-bottom: 5px;
  color: #FFFFFF;
  transition: color 0.4s ease;

  @media (max-width: 480px) {
    font-size: 0.85rem;
    letter-spacing: 0.5px;
  }

  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background-color: var(--color-accent); /* Accent color for underline */
    transition: width 0.3s cubic-bezier(0.25, 1, 0.5, 1);
  }

  &:hover,
  &.active {
    color: var(--color-accent); /* Change text color on hover/active */
    &:after {
      width: 100%;
    }
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1.5rem;
  margin-top: 1rem;

  @media (max-width: 480px) {
    gap: 1.2rem;
    margin-top: 0.5rem;
  }
`;

const SocialLink = styled.a`
  color: #FFFFFF;
  font-size: 1.4rem; /* Slightly larger size for icons */
  transition: color 0.3s ease, transform 0.2s ease;
  display: flex; /* To center the icon if it's not perfectly aligned by default */
  align-items: center;
  justify-content: center;

  @media (max-width: 480px) {
    font-size: 1.2rem;
  }

  &:hover {
    color: var(--color-accent);
    transform: translateY(-3px); /* Subtle hover effect */
  }
`;

const Copyright = styled.p`
  font-size: 0.8rem;
  font-weight: 300;
  letter-spacing: 0.5px;
  margin-top: 2rem;
  color: rgba(255, 255, 255, 0.7); /* Slightly faded copyright text */

  @media (max-width: 768px) {
    margin-top: 1.5rem;
  }

  @media (max-width: 480px) {
    font-size: 0.75rem;
    margin-top: 1rem;
    letter-spacing: 0.3px;
  }
`;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <FooterWrapper>
      <div className="container">
        <FooterContent>
          <FooterLogo to="/">Harsoor Architects</FooterLogo>
          <FooterNav>
            <FooterNavLink to="/about">About Us</FooterNavLink>
            <FooterNavLink to="/services">Services</FooterNavLink>
            <FooterNavLink to="/completed-projects">Projects</FooterNavLink>
            <FooterNavLink to="/careers">Careers</FooterNavLink>
            {/* <FooterNavLink to="/blog">Blog</FooterNavLink> */}
            <FooterNavLink to="/contact">Contact</FooterNavLink>
          </FooterNav>
          <SocialLinks>
            {/* Using FaFacebookF, FaInstagram, FaLinkedinIn components */}
            <SocialLink href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </SocialLink>
            <SocialLink href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram />
            </SocialLink>
            <SocialLink href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn />
            </SocialLink>
          </SocialLinks>
          <Copyright>© {currentYear} Harsoor Architects</Copyright>
        </FooterContent>
      </div>
    </FooterWrapper>
  );
};

export default Footer;