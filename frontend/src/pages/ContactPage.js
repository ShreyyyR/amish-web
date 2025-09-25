import React, { useState } from 'react';
import styled from 'styled-components';
import SectionTitle from '../components/SectionTitle';

const API_BASE = process.env.REACT_APP_API_BASE_URL || '/api';



const PageWrapper = styled.div`
  padding-top: 120px; /* Account for fixed header */
  min-height: 100vh;
  background-color: var(--color-background);
`;

const ContactSection = styled.section`
  padding: 4rem 5%;
  max-width: 1400px;
  margin: 0 auto;
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  margin-top: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const ContactForm = styled.div`
  background: white;
  padding: 3rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid #EAEAEA;
`;

const FormTitle = styled.h3`
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0 0 2rem 0;
  color: var(--color-text);
  text-align: center;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-text);
  margin-bottom: 0.5rem;
  letter-spacing: 0.5px;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem;
  border: 1px solid #EAEAEA;
  border-radius: 8px;
  font-size: 1rem;
  font-family: var(--font-sans);
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
  background: #FAFAFA;

  &:focus {
    outline: none;
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px rgba(106, 14, 42, 0.1);
    background: white;
  }

  &::placeholder {
    color: #999;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 1rem;
  border: 1px solid #EAEAEA;
  border-radius: 8px;
  font-size: 1rem;
  font-family: var(--font-sans);
  min-height: 120px;
  resize: vertical;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
  background: #FAFAFA;

  &:focus {
    outline: none;
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px rgba(106, 14, 42, 0.1);
    background: white;
  }

  &::placeholder {
    color: #999;
  }
`;

const StatusMessage = styled.p`
  margin-top: 1rem;
  padding: 0.75rem;
  border-radius: 8px;
  text-align: center;
  font-size: 0.95rem;
  display: ${({ show }) => (show ? 'block' : 'none')};

  ${({ type }) => {
    if (type === 'success') {
      return `
        background-color: #E6F4EA;
        color: #34A853;
        border: 1px solid #C7E8CA;
      `;
    }
    if (type === 'error') {
      return `
        background-color: #FCE8E6;
        color: #EA4335;
        border: 1px solid #FAD2CF;
      `;
    }
    return `
      background-color: #E8F0FE;
      color: #4285F4;
      border: 1px solid #D2E3FC;
    `;
  }}
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 1rem 2rem;
  background-color: var(--color-accent);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: 1px;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;

  &:hover {
    background-color: #5a0e2a;
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const InfoCard = styled.div`
  background: white;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid #EAEAEA;
  text-align: center;
`;

const InfoTitle = styled.h4`
  font-family: var(--font-serif);
  font-size: 1.3rem;
  font-weight: 600;
  margin: 0 0 1rem 0;
  color: var(--color-text);
`;

const InfoText = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: #666;
  margin: 0;
`;

const ContactLink = styled.a`
  color: var(--color-accent);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;

  &:hover {
    color: #5a0e2a;
  }
`;

const MapContainer = styled.div`
  background: white;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid #EAEAEA;
  text-align: center;
`;

const MapPlaceholder = styled.div`
  width: 100%;
  height: 300px;
  background: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  font-size: 1rem;
  margin-top: 1rem;
`;

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState({ message: '', type: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ message: 'Sending...', type: 'info' });
    try {
      const response = await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (response.ok) {
        setStatus({ message: result.message, type: 'success' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({ message: result.detail || 'Failed to send message. Please try again.', type: 'error' });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus({ message: 'An error occurred. Please try again later.', type: 'error' });
    }
  };

  return (
    <PageWrapper>
      <ContactSection>
        <SectionTitle $align="center">Contact Us</SectionTitle>
        
        <ContactGrid>
          {/* Contact Form */}
          <ContactForm>
            <FormTitle>Send us a Message</FormTitle>
            <form onSubmit={handleSubmit}>
              <FormGroup>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="message">Message *</Label>
                <TextArea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project or inquiry..."
                  required
                />
              </FormGroup>

              <SubmitButton type="submit">
                Send Message
              </SubmitButton>
              <StatusMessage show={status.message} type={status.type}>
                {status.message}
              </StatusMessage>
            </form>
          </ContactForm>

          {/* Contact Information */}
          <ContactInfo>
            <InfoCard>
              <InfoTitle>Visit Us</InfoTitle>
              <InfoText>
                #2443, 15th Cross, 9th main<br />
                E-Block, Sahakar Nagar<br />
                Bengaluru – 560092
              </InfoText>
            </InfoCard>

            <InfoCard>
              <InfoTitle>Call Us</InfoTitle>
              <InfoText>
                <ContactLink href="tel:+919353408151">
                  +91 9353408151
                </ContactLink>
              </InfoText>
            </InfoCard>

            <InfoCard>
              <InfoTitle>Email Us</InfoTitle>
              <InfoText>
                <ContactLink href="mailto:harsoorarchitects@gmail.com">
                  harsoorarchitects@gmail.com
                </ContactLink>
              </InfoText>
            </InfoCard>

            <MapContainer>
              <InfoTitle>Our Location</InfoTitle>
              <MapPlaceholder>
                Map will be embedded here
              </MapPlaceholder>
            </MapContainer>
          </ContactInfo>
        </ContactGrid>
      </ContactSection>
    </PageWrapper>
  );
};

export default ContactPage;