import React from 'react';
import Hero from '../components/Hero';
import BriefManifesto from '../components/BriefManifesto';
import BriefFeaturedWorks from '../components/BriefFeaturedWorks';

const HomePage = () => {
  return (
    <main>
      <Hero />
      <BriefManifesto />
      <BriefFeaturedWorks />
    </main>
  );
};

export default HomePage;