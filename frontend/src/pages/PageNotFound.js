import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const NotFoundContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 70vh;
  padding: 2rem;
  text-align: center;
`;

const NotFoundTitle = styled.h1`
  font-size: 6rem;
  font-weight: bold;
  color: #1976d2;
  margin: 0;
  line-height: 1;
`;

const NotFoundSubtitle = styled.h2`
  font-size: 2rem;
  color: #333;
  margin: 1rem 0;
`;

const NotFoundMessage = styled.p`
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 2rem;
  max-width: 500px;
`;

const HomeButton = styled.button`
  padding: 12px 32px;
  font-size: 1.1rem;
  background-color: #1976d2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;

  &:hover {
    background-color: #1565c0;
  }
`;

const PageNotFound = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <NotFoundContainer>
      <NotFoundTitle>404</NotFoundTitle>
      <NotFoundSubtitle>Page Not Found</NotFoundSubtitle>
      <NotFoundMessage>
        The page you're looking for doesn't exist. It might have been moved, 
        deleted, or you entered the wrong URL.
      </NotFoundMessage>
      <HomeButton onClick={handleGoHome}>
        Go to Homepage
      </HomeButton>
    </NotFoundContainer>
  );
};

export default PageNotFound;
