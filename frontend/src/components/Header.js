import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { NavLink as Link, useLocation } from 'react-router-dom';

// The 'scrolled' prop will be passed based on the user's scroll position
const HeaderWrapper = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 1.5rem 3rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 1000;
  
  /* DYNAMIC STYLING BASED ON THE '$scrolled' PROP - ONLY ON HOME PAGE */
  background-color: ${props => {
    if (props.$isHomePage) {
      return props.$scrolled ? 'rgba(255, 255, 255, 0.85)' : 'transparent';
    }
    return 'rgba(255, 255, 255, 0.95)';
  }};
  backdrop-filter: ${props => {
    if (props.$isHomePage) {
      return props.$scrolled ? 'blur(10px)' : 'none';
    }
    return 'blur(10px)';
  }};
  border-bottom: ${props => {
    if (props.$isHomePage) {
      return props.$scrolled ? '1px solid #EAEAEA' : '1px solid transparent';
    }
    return '1px solid #EAEAEA';
  }};
  
  /* Smooth transition for all changes */
  transition: background-color 0.4s ease, border-bottom 0.4s ease;
`;

const LogoLink = styled(Link)`
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
  text-decoration: none;
  
  /* Text color changes based on scroll - ONLY ON HOME PAGE */
  color: ${props => {
    if (props.$isHomePage) {
      return props.$scrolled ? 'var(--color-text)' : '#FFFFFF';
    }
    return 'var(--color-text)';
  }};
  text-shadow: ${props => {
    if (props.$isHomePage) {
      return props.$scrolled ? 'none' : '0 1px 5px rgba(0,0,0,0.2)';
    }
    return 'none';
  }};
  transition: color 0.4s ease;
`;

const Nav = styled.nav`
  display: flex;
  gap: 2.5rem;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  text-decoration: none;
  font-family: var(--font-sans);
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: 1px;
  position: relative;
  padding-bottom: 5px;
  color: ${props => {
    if (props.$isHomePage) {
      return props.$scrolled ? 'var(--color-text)' : '#FFFFFF';
    }
    return 'var(--color-text)';
  }};
  text-shadow: ${props => {
    if (props.$isHomePage) {
      return props.$scrolled ? 'none' : '0 1px 5px rgba(0,0,0,0.2)';
    }
    return 'none';
  }};
  transition: color 0.4s ease;
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background-color: ${props => {
      if (props.$isHomePage) {
        return props.$scrolled ? 'var(--color-accent)' : '#FFFFFF';
      }
      return 'var(--color-accent)';
    }};
    transition: width 0.3s cubic-bezier(0.25, 1, 0.5, 1);
  }
  &:hover:after,
  &.active:after {
    width: 100%;
  }
`;

// Dropdown container
const DropdownContainer = styled.div`
  position: relative;
  display: inline-block;
`;

// Dropdown trigger button
const DropdownTrigger = styled.button`
  background: none;
  border: none;
  text-decoration: none;
  font-family: var(--font-sans);
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: 1px;
  position: relative;
  padding-bottom: 5px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${props => {
    if (props.$isHomePage) {
      return props.$scrolled ? 'var(--color-text)' : '#FFFFFF';
    }
    return 'var(--color-text)';
  }};
  text-shadow: ${props => {
    if (props.$isHomePage) {
      return props.$scrolled ? 'none' : '0 1px 5px rgba(0,0,0,0.2)';
    }
    return 'none';
  }};
  transition: color 0.4s ease;
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background-color: ${props => {
      if (props.$isHomePage) {
        return props.$scrolled ? 'var(--color-accent)' : '#FFFFFF';
      }
      return 'var(--color-accent)';
    }};
    transition: width 0.3s cubic-bezier(0.25, 1, 0.5, 1);
  }
  &:hover:after,
  &.active:after {
    width: 100%;
  }
  &:hover {
    color: ${props => {
      if (props.$isHomePage) {
        return props.$scrolled ? 'var(--color-accent)' : '#FFFFFF';
      }
      return 'var(--color-accent)';
    }};
  }
`;

// Arrow icon
const Arrow = styled.span`
  font-size: 0.7rem;
  transition: transform 0.3s ease;
  transform: ${props => props.$isOpen ? 'rotate(90deg)' : 'rotate(0deg)'};
`;

// Dropdown menu
const DropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  background: white;
  border: 1px solid #EAEAEA;
  border-top: 2px solid var(--color-accent);
  border-radius: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  min-width: 200px;
  opacity: ${props => props.$isOpen ? '1' : '0'};
  visibility: ${props => props.$isOpen ? 'visible' : 'hidden'};
  transform: ${props => props.$isOpen ? 'translateY(0)' : 'translateY(-10px)'};
  transition: all 0.3s ease;
  z-index: 1001;
`;

// Dropdown item
const DropdownItem = styled(Link)`
  display: block;
  padding: 0.75rem 1rem;
  text-decoration: none;
  font-family: var(--font-sans);
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: 1px;
  text-transform: none;
  color: #666666;
  transition: background-color 0.3s ease, color 0.3s ease;
  &:hover {
    background-color: #f8f8f8;
    color: var(--color-accent);
  }
  &:first-child {
    border-bottom: 1px solid #f0f0f0;
  }
`;

const MobileNavIcon = styled.div`
  display: none;
  cursor: pointer;
  z-index: 1002;

  @media (max-width: 768px) {
    display: block;
  }
  div {
    width: 25px;
    height: 3px;
    background-color: ${props => {
      if (props.$isHomePage) {
        return props.$scrolled ? 'var(--color-text)' : '#FFFFFF';
      }
      return 'var(--color-text)';
    }};
    margin: 5px 0;
    transition: 0.4s;
  }
`;

const MobileNavMenu = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: auto;
  background-color: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #EAEAEA;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease-in-out;
  transform: ${props => props.$isOpen ? 'translateY(0)' : 'translateY(-100%)'};
  z-index: 1001;
  padding: 5rem 2rem 2rem;
  a {
    font-size: 1.2rem;
    margin: 1rem 0;
    color: var(--color-text);
    text-decoration: none;
    padding: 0.5rem 0;
    border-bottom: 1px solid transparent;
    transition: all 0.3s ease;
    width: 100%;
    text-align: center;
    &:hover {
      color: var(--color-accent);
      border-bottom-color: var(--color-accent);
    }
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1.5rem;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--color-text);
  cursor: pointer;
  padding: 0.5rem;
  line-height: 1;
  transition: color 0.3s ease;

  &:hover {
    color: var(--color-accent);
  }
`;

const MobileMenuBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.3);
  opacity: ${props => props.$isOpen ? '1' : '0'};
  visibility: ${props => props.$isOpen ? 'visible' : 'hidden'};
  transition: opacity 0.3s ease, visibility 0.3s ease;
  z-index: 1000;
`;

const Header = () => {
  // 1. STATE TO TRACK SCROLL
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // 2. STATE TO TRACK DROPDOWN
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  // 3. GET CURRENT LOCATION
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // 4. EFFECT TO ADD SCROLL LISTENER - ONLY ON HOME PAGE
  useEffect(() => {
    if (!isHomePage) {
      setScrolled(false);
      return;
    }

    const handleScroll = () => {
      // Set state to true if user has scrolled more than 50px, false otherwise
      setScrolled(window.scrollY > 50);
    };

    // Add listener when component mounts
    window.addEventListener('scroll', handleScroll);

    // Clean up listener when component unmounts
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isHomePage]); // Dependency on isHomePage

  // 5. HANDLE DROPDOWN TOGGLE
  const handleDropdownToggle = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  // 6. CLOSE DROPDOWN WHEN CLICKING OUTSIDE
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isDropdownOpen && !event.target.closest('.dropdown-container')) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <HeaderWrapper className="header-wrapper" $scrolled={scrolled} $isHomePage={isHomePage}>
        <LogoLink to="/" $scrolled={scrolled} $isHomePage={isHomePage}>Harsoor Architects</LogoLink>
        <Nav className="header-nav">
            <NavLink to="/about" $scrolled={scrolled} $isHomePage={isHomePage}>About Us</NavLink>
            <NavLink to="/services" $scrolled={scrolled} $isHomePage={isHomePage}>Services</NavLink>

            {/* Work Dropdown */}
            <DropdownContainer className="dropdown-container">
              <DropdownTrigger
                onClick={handleDropdownToggle}
                $scrolled={scrolled}
                $isHomePage={isHomePage}
              >
                Work
                <Arrow $isOpen={isDropdownOpen}>{'>'}</Arrow>
              </DropdownTrigger>
              <DropdownMenu $isOpen={isDropdownOpen}>
                <DropdownItem to="/ongoing-projects">+ ONGOING PROJECTS</DropdownItem>
                <DropdownItem to="/completed-projects">+ COMPLETED PROJECTS</DropdownItem>
              </DropdownMenu>
            </DropdownContainer>

            <NavLink to="/careers" $scrolled={scrolled} $isHomePage={isHomePage}>Careers</NavLink>
            {/* <NavLink to="/blog" $scrolled={scrolled} $isHomePage={isHomePage}>Blog</NavLink> */}
            <NavLink to="/contact" $scrolled={scrolled} $isHomePage={isHomePage}>Contact</NavLink>
        </Nav>
        <MobileNavIcon className="mobile-nav-icon" onClick={handleMobileMenuToggle} $scrolled={scrolled} $isHomePage={isHomePage}>
          <div />
          <div />
          <div />
        </MobileNavIcon>
      </HeaderWrapper>
      <MobileMenuBackdrop $isOpen={isMobileMenuOpen} onClick={handleMobileMenuToggle} />
      <MobileNavMenu $isOpen={isMobileMenuOpen}>
        <CloseButton onClick={handleMobileMenuToggle}>&times;</CloseButton>
        <NavLink to="/about" onClick={handleMobileMenuToggle}>About Us</NavLink>
        <NavLink to="/services" onClick={handleMobileMenuToggle}>Services</NavLink>
        <NavLink to="/ongoing-projects" onClick={handleMobileMenuToggle}>Ongoing Projects</NavLink>
        <NavLink to="/completed-projects" onClick={handleMobileMenuToggle}>Completed Projects</NavLink>
        <NavLink to="/careers" onClick={handleMobileMenuToggle}>Careers</NavLink>
        {/* <NavLink to="/blog" onClick={handleMobileMenuToggle}>Blog</NavLink> */}
        <NavLink to="/contact" onClick={handleMobileMenuToggle}>Contact</NavLink>
      </MobileNavMenu>
    </>
  );
};

export default Header;