// import React, { useState } from 'react';
// import styled from 'styled-components';
// import SectionTitle from '../components/SectionTitle';
 
// const API_BASE = process.env.REACT_APP_API_BASE_URL || '/api';

// const PageWrapper = styled.div`
//   padding-top: 120px; /* Account for fixed header */
//   min-height: 100vh;
//   background-color: var(--color-background);
// `;

// const CareersSection = styled.section`
//   padding: 4rem 5%;
//   max-width: 1400px;
//   margin: 0 auto;

//   @media (max-width: 768px) {
//     padding: 3rem 3%;
//   }

//   @media (max-width: 480px) {
//     padding: 2rem 2%;
//   }
// `;

// const IntroSection = styled.div`
//   text-align: center;
//   margin-bottom: 4rem;
// `;

// const IntroText = styled.p`
//   font-size: 1.1rem;
//   line-height: 1.8;
//   color: #666;
//   max-width: 800px;
//   margin: 2rem auto 0;
// `;



// const ApplicationForm = styled.div`
//   background: white;
//   padding: 3rem;
//   border-radius: 12px;
//   box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
//   border: 1px solid #EAEAEA;
//   margin-top: 3rem;

//   @media (max-width: 768px) {
//     padding: 2rem 1.5rem;
//     margin-top: 2rem;
//   }

//   @media (max-width: 480px) {
//     padding: 1.5rem 1rem;
//     margin-top: 1.5rem;
//     border-radius: 8px;
//   }
// `;

// const FormTitle = styled.h3`
//   font-family: var(--font-serif);
//   font-size: 1.5rem;
//   font-weight: 600;
//   margin: 0 0 2rem 0;
//   color: var(--color-text);
//   text-align: center;

//   @media (max-width: 768px) {
//     font-size: 1.3rem;
//     margin: 0 0 1.5rem 0;
//   }

//   @media (max-width: 480px) {
//     font-size: 1.2rem;
//     margin: 0 0 1rem 0;
//   }
// `;

// const FormGrid = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 1.5rem;

//   @media (max-width: 768px) {
//     grid-template-columns: 1fr;
//     gap: 1.2rem;
//   }

//   @media (max-width: 480px) {
//     gap: 1rem;
//   }
// `;

// const FormGroup = styled.div`
//   margin-bottom: 1.5rem;
// `;

// const FormGroupFull = styled.div`
//   margin-bottom: 1.5rem;
//   grid-column: 1 / -1;
// `;

// const Label = styled.label`
//   display: block;
//   font-size: 0.9rem;
//   font-weight: 500;
//   color: var(--color-text);
//   margin-bottom: 0.5rem;
//   letter-spacing: 0.5px;
// `;

// const Input = styled.input`
//   width: 100%;
//   min-width: 0; /* Allow shrinking but prevent collapse */
//   padding: 1rem;
//   border: 1px solid #EAEAEA;
//   border-radius: 8px;
//   font-size: 1rem;
//   font-family: var(--font-sans);
//   transition: border-color 0.3s ease, box-shadow 0.3s ease;
//   background: #FAFAFA;
//   box-sizing: border-box; /* Include padding in width calculation */

//   @media (max-width: 480px) {
//     padding: 0.8rem;
//     font-size: 0.9rem;
//   }

//   &:focus {
//     outline: none;
//     border-color: var(--color-accent);
//     box-shadow: 0 0 0 3px rgba(106, 14, 42, 0.1);
//     background: white;
//   }

//   &::placeholder {
//     color: #999;
//   }
// `;

// const Select = styled.select`
//   width: 100%;
//   min-width: 0;
//   padding: 1rem;
//   border: 1px solid #EAEAEA;
//   border-radius: 8px;
//   font-size: 1rem;
//   font-family: var(--font-sans);
//   transition: border-color 0.3s ease, box-shadow 0.3s ease;
//   background: #FAFAFA;
//   cursor: pointer;
//   box-sizing: border-box;

//   @media (max-width: 480px) {
//     padding: 0.8rem;
//     font-size: 0.9rem;
//   }

//   &:focus {
//     outline: none;
//     border-color: var(--color-accent);
//     box-shadow: 0 0 0 3px rgba(106, 14, 42, 0.1);
//     background: white;
//   }
// `;

// const TextArea = styled.textarea`
//   width: 100%;
//   min-width: 0;
//   padding: 1rem;
//   border: 1px solid #EAEAEA;
//   border-radius: 8px;
//   font-size: 1rem;
//   font-family: var(--font-sans);
//   min-height: 120px;
//   resize: vertical;
//   transition: border-color 0.3s ease, box-shadow 0.3s ease;
//   background: #FAFAFA;
//   box-sizing: border-box;

//   @media (max-width: 480px) {
//     padding: 0.8rem;
//     font-size: 0.9rem;
//     min-height: 100px;
//   }

//   &:focus {
//     outline: none;
//     border-color: var(--color-accent);
//     box-shadow: 0 0 0 3px rgba(106, 14, 42, 0.1);
//     background: white;
//   }

//   &::placeholder {
//     color: #999;
//   }
// `;

// const FileInput = styled.div`
//   position: relative;
//   display: inline-block;
//   width: 100%;
// `;

// const FileInputButton = styled.label`
//   display: inline-block;
//   padding: 1rem;
//   border: 2px dashed #EAEAEA;
//   border-radius: 8px;
//   background: #FAFAFA;
//   color: #666;
//   font-size: 1rem;
//   text-align: center;
//   cursor: pointer;
//   transition: border-color 0.3s ease, background-color 0.3s ease;
//   width: 100%;

//   &:hover {
//     border-color: var(--color-accent);
//     background: #f8f8f8;
//   }
// `;

// const HiddenFileInput = styled.input`
//   position: absolute;
//   opacity: 0;
//   width: 0;
//   height: 0;
// `;

// const StatusMessage = styled.p`
//   margin-top: 1rem;
//   padding: 0.75rem;
//   border-radius: 8px;
//   text-align: center;
//   font-size: 0.95rem;
//   display: ${({ show }) => (show ? 'block' : 'none')};

//   ${({ type }) => {
//     if (type === 'success') {
//       return `
//         background-color: #E6F4EA;
//         color: #34A853;
//         border: 1px solid #C7E8CA;
//       `;
//     }
//     if (type === 'error') {
//       return `
//         background-color: #FCE8E6;
//         color: #EA4335;
//         border: 1px solid #FAD2CF;
//       `;
//     }
//     return `
//       background-color: #E8F0FE;
//       color: #4285F4;
//       border: 1px solid #D2E3FC;
//     `;
//   }}
// `;

// const SubmitButton = styled.button`
//   width: 100%;
//   padding: 1rem 2rem;
//   background-color: var(--color-accent);
//   color: white;
//   border: none;
//   border-radius: 8px;
//   font-size: 1rem;
//   font-weight: 500;
//   letter-spacing: 1px;
//   text-transform: uppercase;
//   cursor: pointer;
//   transition: background-color 0.3s ease, transform 0.2s ease;

//   &:hover {
//     background-color: #5a0e2a;
//     transform: translateY(-2px);
//   }

//   &:active {
//     transform: translateY(0);
//   }
// `;

// const CareersPage = () => {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     phone: '',
//     position: '',
//     experience: '',
//     education: '',
//     coverLetter: '',
//     resume: null
//   });

//   const [selectedFile, setSelectedFile] = useState(null);
//   const [status, setStatus] = useState({ message: '', type: '' });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     setSelectedFile(file);
//     setFormData({
//       ...formData,
//       resume: file
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setStatus({ message: 'Submitting...', type: 'info' });

//     try {
//       const formDataToSend = new FormData();
//       Object.keys(formData).forEach(key => {
//         if (formData[key]) {
//           formDataToSend.append(key, formData[key]);
//         }
//       });

//       const response = await fetch(`${API_BASE}/careers`, {
//         method: 'POST',
//         body: formDataToSend,
//       });

//       const result = await response.json();
//       if (response.ok) {
//         setStatus({ message: result.message, type: 'success' });
//         setFormData({
//           firstName: '',
//           lastName: '',
//           email: '',
//           phone: '',
//           position: '',
//           experience: '',
//           education: '',
//           coverLetter: '',
//           resume: null
//         });
//         setSelectedFile(null);
//       } else {
//         setStatus({ message: result.detail || 'Failed to submit application. Please try again.', type: 'error' });
//       }
//     } catch (error) {
//       console.error('Error submitting application:', error);
//       setStatus({ message: 'An error occurred. Please try again later.', type: 'error' });
//     }
//   };

//   return (
//     <PageWrapper>
//       <CareersSection>
//         <IntroSection>
//           <SectionTitle $align="center">Join Our Team</SectionTitle>
//           <IntroText>
//             At Harsoor Architects, we believe in fostering creativity, innovation, and excellence. 
//             Join our dynamic team of professionals and be part of creating exceptional architectural experiences. 
//             We offer competitive compensation, professional growth opportunities, and a collaborative work environment.
//           </IntroText>
//         </IntroSection>

//         <ApplicationForm>
//           <FormTitle>Job Application Form</FormTitle>
//           <form onSubmit={handleSubmit}>
//             <FormGrid>
//               <FormGroup>
//                 <Label htmlFor="firstName">First Name *</Label>
//                 <Input
//                   type="text"
//                   id="firstName"
//                   name="firstName"
//                   value={formData.firstName}
//                   onChange={handleChange}
//                   placeholder="Enter your first name"
//                   required
//                 />
//               </FormGroup>

//               <FormGroup>
//                 <Label htmlFor="lastName">Last Name *</Label>
//                 <Input
//                   type="text"
//                   id="lastName"
//                   name="lastName"
//                   value={formData.lastName}
//                   onChange={handleChange}
//                   placeholder="Enter your last name"
//                   required
//                 />
//               </FormGroup>

//               <FormGroup>
//                 <Label htmlFor="email">Email Address *</Label>
//                 <Input
//                   type="email"
//                   id="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="Enter your email address"
//                   required
//                 />
//               </FormGroup>

//               <FormGroup>
//                 <Label htmlFor="phone">Phone Number *</Label>
//                 <Input
//                   type="tel"
//                   id="phone"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="Enter your phone number"
//                   required
//                 />
//               </FormGroup>

//               <FormGroup>
//                 <Label htmlFor="position">Position Applied For *</Label>
//                 <Select
//                   id="position"
//                   name="position"
//                   value={formData.position}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">Select a position</option>
//                   <option value="Senior Architect">Senior Architect</option>
//                   <option value="Interior Designer">Interior Designer</option>
//                   <option value="Junior Architect">Junior Architect</option>
//                   <option value="Project Manager">Project Manager</option>
//                   <option value="Other">Other</option>
//                 </Select>
//               </FormGroup>

//               <FormGroup>
//                 <Label htmlFor="experience">Years of Experience *</Label>
//                 <Select
//                   id="experience"
//                   name="experience"
//                   value={formData.experience}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">Select experience level</option>
//                   <option value="0-1 years">0-1 years</option>
//                   <option value="1-3 years">1-3 years</option>
//                   <option value="3-5 years">3-5 years</option>
//                   <option value="5+ years">5+ years</option>
//                 </Select>
//               </FormGroup>

//               <FormGroup>
//                 <Label htmlFor="education">Highest Education *</Label>
//                 <Input
//                   type="text"
//                   id="education"
//                   name="education"
//                   value={formData.education}
//                   onChange={handleChange}
//                   placeholder="e.g., B.Arch, M.Arch, etc."
//                   required
//                 />
//               </FormGroup>

//               <FormGroup>
//                 <Label htmlFor="resume">Resume/CV *</Label>
//                 <FileInput>
//                   <FileInputButton htmlFor="resume">
//                     {selectedFile ? selectedFile.name : "Click to upload resume (PDF, DOC, DOCX)"}
//                   </FileInputButton>
//                   <HiddenFileInput
//                     type="file"
//                     id="resume"
//                     name="resume"
//                     accept=".pdf,.doc,.docx"
//                     onChange={handleFileChange}
//                     required
//                   />
//                 </FileInput>
//               </FormGroup>
//             </FormGrid>

//             <FormGroupFull>
//               <Label htmlFor="coverLetter">Cover Letter</Label>
//               <TextArea
//                 id="coverLetter"
//                 name="coverLetter"
//                 value={formData.coverLetter}
//                 onChange={handleChange}
//                 placeholder="Tell us why you're interested in this position and what makes you a great fit for our team..."
//               />
//             </FormGroupFull>

//             <SubmitButton type="submit">
//               Submit Application
//             </SubmitButton>
//             <StatusMessage show={status.message} type={status.type}>
//               {status.message}
//             </StatusMessage>
//           </form>
//         </ApplicationForm>
//       </CareersSection>
//     </PageWrapper>
//   );
// };

// export default CareersPage; 

import React, { useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import SectionTitle from '../components/SectionTitle';

const API_BASE = process.env.REACT_APP_API_BASE_URL || '/api';

// Global fix for overflow & box sizing
const GlobalStyle = createGlobalStyle`
  html, body {
    max-width: 100%;
    overflow-x: hidden;
  }
  *, *::before, *::after {
    box-sizing: border-box;
  }
`;

const PageWrapper = styled.div`
  padding-top: 120px; /* Account for fixed header */
  min-height: 100vh;
  background-color: var(--color-background);
  overflow-x: hidden; /* Prevent horizontal scroll */
`;

const CareersSection = styled.section`
  padding: 4rem 5%;
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 3rem 3%;
  }

  @media (max-width: 480px) {
    padding: 2rem 2%;
  }
`;

const IntroSection = styled.div`
  text-align: center;
  margin-bottom: 4rem;
`;

const IntroText = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  color: #666;
  max-width: 800px;
  margin: 2rem auto 0;
`;

const ApplicationForm = styled.div`
  background: white;
  padding: 3rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid #EAEAEA;
  margin-top: 3rem;

  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
    margin-top: 2rem;
  }

  @media (max-width: 480px) {
    padding: 1.5rem 1rem;
    margin-top: 1.5rem;
    border-radius: 8px;
  }
`;

const FormTitle = styled.h3`
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0 0 2rem 0;
  color: var(--color-text);
  text-align: center;

  @media (max-width: 768px) {
    font-size: 1.3rem;
    margin: 0 0 1.5rem 0;
  }

  @media (max-width: 480px) {
    font-size: 1.2rem;
    margin: 0 0 1rem 0;
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.2rem;
  }

  @media (max-width: 480px) {
    gap: 1rem;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const FormGroupFull = styled.div`
  margin-bottom: 1.5rem;
  grid-column: 1 / -1;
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
  min-width: 0;
  padding: 1rem;
  border: 1px solid #EAEAEA;
  border-radius: 8px;
  font-size: 1rem;
  font-family: var(--font-sans);
  background: #FAFAFA;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;

  @media (max-width: 480px) {
    padding: 0.8rem;
    font-size: 0.9rem;
  }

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

const Select = styled.select`
  width: 100%;
  min-width: 0;
  padding: 1rem;
  border: 1px solid #EAEAEA;
  border-radius: 8px;
  font-size: 1rem;
  font-family: var(--font-sans);
  background: #FAFAFA;
  cursor: pointer;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;

  @media (max-width: 480px) {
    padding: 0.8rem;
    font-size: 0.9rem;
  }

  &:focus {
    outline: none;
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px rgba(106, 14, 42, 0.1);
    background: white;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  min-width: 0;
  padding: 1rem;
  border: 1px solid #EAEAEA;
  border-radius: 8px;
  font-size: 1rem;
  font-family: var(--font-sans);
  min-height: 120px;
  resize: vertical;
  background: #FAFAFA;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;

  @media (max-width: 480px) {
    padding: 0.8rem;
    font-size: 0.9rem;
    min-height: 100px;
  }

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

const FileInput = styled.div`
  position: relative;
  display: inline-block;
  width: 100%;
`;

const FileInputButton = styled.label`
  display: inline-block;
  padding: 1rem;
  border: 2px dashed #EAEAEA;
  border-radius: 8px;
  background: #FAFAFA;
  color: #666;
  font-size: 1rem;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.3s ease, background-color 0.3s ease;
  width: 100%;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  &:hover {
    border-color: var(--color-accent);
    background: #f8f8f8;
  }
`;

const HiddenFileInput = styled.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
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

const CareersPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    education: '',
    coverLetter: '',
    resume: null
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [status, setStatus] = useState({ message: '', type: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    setFormData({
      ...formData,
      resume: file
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ message: 'Submitting...', type: 'info' });

    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key]) {
          formDataToSend.append(key, formData[key]);
        }
      });

      const response = await fetch(`${API_BASE}/careers`, {
        method: 'POST',
        body: formDataToSend,
      });

      const result = await response.json();
      if (response.ok) {
        setStatus({ message: result.message, type: 'success' });
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          position: '',
          experience: '',
          education: '',
          coverLetter: '',
          resume: null
        });
        setSelectedFile(null);
      } else {
        setStatus({ message: result.detail || 'Failed to submit application. Please try again.', type: 'error' });
      }
    } catch (error) {
      console.error('Error submitting application:', error);
      setStatus({ message: 'An error occurred. Please try again later.', type: 'error' });
    }
  };

  return (
    <>
      <GlobalStyle />
      <PageWrapper>
        <CareersSection>
          <IntroSection>
            <SectionTitle $align="center">Join Our Team</SectionTitle>
            <IntroText>
              At Harsoor Architects, we believe in fostering creativity, innovation, and excellence. 
              Join our dynamic team of professionals and be part of creating exceptional architectural experiences. 
              We offer competitive compensation, professional growth opportunities, and a collaborative work environment.
            </IntroText>
          </IntroSection>

          <ApplicationForm>
            <FormTitle>Job Application Form</FormTitle>
            <form onSubmit={handleSubmit}>
              <FormGrid>
                <FormGroup>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Enter your first name"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Enter your last name"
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
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="position">Position Applied For *</Label>
                  <Select
                    id="position"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a position</option>
                    <option value="Senior Architect">Senior Architect</option>
                    <option value="Interior Designer">Interior Designer</option>
                    <option value="Junior Architect">Junior Architect</option>
                    <option value="Project Manager">Project Manager</option>
                    <option value="Other">Other</option>
                  </Select>
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="experience">Years of Experience *</Label>
                  <Select
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select experience level</option>
                    <option value="0-1 years">0-1 years</option>
                    <option value="1-3 years">1-3 years</option>
                    <option value="3-5 years">3-5 years</option>
                    <option value="5+ years">5+ years</option>
                  </Select>
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="education">Highest Education *</Label>
                  <Input
                    type="text"
                    id="education"
                    name="education"
                    value={formData.education}
                    onChange={handleChange}
                    placeholder="e.g., B.Arch, M.Arch, etc."
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="resume">Resume/CV *</Label>
                  <FileInput>
                    <FileInputButton htmlFor="resume">
                      {selectedFile ? selectedFile.name : "Click to upload resume (PDF, DOC, DOCX)"}
                    </FileInputButton>
                    <HiddenFileInput
                      type="file"
                      id="resume"
                      name="resume"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      required
                    />
                  </FileInput>
                </FormGroup>
              </FormGrid>

              <FormGroupFull>
                <Label htmlFor="coverLetter">Cover Letter</Label>
                <TextArea
                  id="coverLetter"
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleChange}
                  placeholder="Tell us why you're interested in this position and what makes you a great fit for our team..."
                />
              </FormGroupFull>

              <SubmitButton type="submit">
                Submit Application
              </SubmitButton>
              <StatusMessage show={status.message} type={status.type}>
                {status.message}
              </StatusMessage>
            </form>
          </ApplicationForm>
        </CareersSection>
      </PageWrapper>
    </>
  );
};

export default CareersPage;
