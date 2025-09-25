import React from 'react';
import SectionTitle from '../components/SectionTitle';

const blogPosts = [
  {
    id: 1,
    title: 'The Principles of Sustainable Architecture',
    excerpt: 'Exploring how modern architecture can co-exist with nature, focusing on eco-friendly materials and energy efficiency.',
    imageUrl: 'https://source.unsplash.com/random/800x600?architecture,sustainable'
  },
  {
    id: 2,
    title: 'Minimalism in Modern Home Design',
    excerpt: 'A look into the "less is more" philosophy and how it translates to serene and functional living spaces.',
    imageUrl: 'https://source.unsplash.com/random/800x600?architecture,minimalist'
  },
  {
    id: 3,
    title: 'The Future of Urban Planning',
    excerpt: 'How architects are reimagining cityscapes to be more human-centric, green, and interconnected.',
    imageUrl: 'https://source.unsplash.com/random/800x600?city,future'
  },
  {
    id: 4,
    title: 'Integrating Smart Home Technology',
    excerpt: 'Seamlessly blending cutting-edge technology with timeless design for a home that is both intelligent and beautiful.',
    imageUrl: 'https://source.unsplash.com/random/800x600?smart,home'
  },
];

const BlogPage = () => {
  return (
    <div className="blog-container">
      <SectionTitle $align="center">Our Blog</SectionTitle>
      <div className="blog-grid">
        {blogPosts.map((post) => (
          <div className="blog-card" key={post.id}>
            <img src={post.imageUrl} alt={post.title} className="card-image" />
            <div className="card-content">
              <h3 className="card-title">{post.title}</h3>
              <p className="card-excerpt">{post.excerpt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;