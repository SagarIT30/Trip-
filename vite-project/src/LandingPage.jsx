import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css'; 
import CircularGallery from './CircularGallery'; 
import Packages from './Packages'; 
import Folder from './Folder'; 
import Footer from './Footer'; 

const LandingPage = () => {

  // ✅ 1. Add Scroll Function
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const reviewItems = [
    <div className="review-item" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '5px' }}>
      <h3 style={{ margin: '0 0 5px 0', fontSize: '12px', color: '#333' }}>Anjali S.</h3>
      <div style={{ color: '#ffb400', fontSize: '10px', marginBottom: '5px' }}>★★★★★</div>
      <p style={{ fontSize: '8px', lineHeight: '1.4', margin: '0', color: '#555' }}>
        "Planning my Europe trip was so easy! 10/10 recommended."
      </p>
    </div>,
    <div className="review-item" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '5px' }}>
      <h3 style={{ margin: '0 0 5px 0', fontSize: '12px', color: '#333' }}>Rahul K.</h3>
      <div style={{ color: '#ffb400', fontSize: '10px', marginBottom: '5px' }}>★★★★★</div>
      <p style={{ fontSize: '8px', lineHeight: '1.4', margin: '0', color: '#555' }}>
        "Best prices for Maldives packages. Support was great."
      </p>
    </div>,
    <div className="review-item" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '5px' }}>
      <h3 style={{ margin: '0 0 5px 0', fontSize: '12px', color: '#333' }}>Vikram R.</h3>
      <div style={{ color: '#ffb400', fontSize: '10px', marginBottom: '5px' }}>★★★★☆</div>
      <p style={{ fontSize: '8px', lineHeight: '1.4', margin: '0', color: '#555' }}>
        "Loved the custom itinerary feature. Will book again."
      </p>
    </div>
  ];

  const galleryItems = [
    { image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop', text: 'Paris' },
    { image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1974&auto=format&fit=crop', text: 'Goa' },
    { image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop', text: 'Japan' },
    { image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop', text: 'London' },
    { image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=2552&auto=format&fit=crop', text: 'New York' },
    { image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2525&auto=format&fit=crop', text: 'Bali' },
    { image: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1776&auto=format&fit=crop', text: 'Taj Mahal' }
  ];

  return (
    <div className="landing-wrapper">
      <nav className="navbar">
        <div className="logo">TripPlanner.</div>
        <div className="nav-links">
          <a href="#" onClick={() => window.scrollTo(0,0)}>Home</a>
          <a href="#reviews-section" onClick={(e) => {e.preventDefault(); scrollToSection('reviews-section')}}>About</a>
          <a href="#packages-section" onClick={(e) => {e.preventDefault(); scrollToSection('packages-section')}}>Services</a>
          <a href="#contact" onClick={(e) => {e.preventDefault(); scrollToSection('contact')}}>Contact</a>
        </div>
        <div className="nav-buttons">
            <Link to="/login"><button className="btn-login">Login</button></Link>
            <Link to="/create-trip"><button className="btn-get-started">Get Started</button></Link>
        </div>
      </nav>

      <div className="hero-container">
        <div className="hero-text">
          <h1 className="main-heading">It's a Big World <br/> Out There, <br/> <span className="gradient-text">Go Explore</span></h1>
          <p className="subtitle">We always make our customer happy by providing as many choices as possible. Discover the beauty of the journey.</p>
          <div className="hero-buttons">
            {/* Navigates to Create Trip */}
            <Link to="/create-trip"><button className="btn-primary">Get Exploration</button></Link>
            
            {/* Scrolls to Reviews */}
            <button className="btn-outline" onClick={() => scrollToSection('reviews-section')}>Read More</button>
          </div>
        </div>
        <div className="hero-image-container">
           <img src="/Trip (2).jpg" alt="Traveler" className="hero-img" />
        </div>
      </div>

      {/* ✅ Added ID for Scrolling */}
      <div id="packages-section">
        <Packages />
      </div>

      {/* Review Folder Section */}
      {/* ✅ Added ID for Scrolling */}
      <div id="reviews-section" style={{ 
          width: '100%',
          minHeight: '850px',
          paddingBottom: '100px',
          backgroundColor: '#ffffff', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          paddingTop: '60px'
      }}>
          <div style={{ textAlign: 'center', zIndex: 5 }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '10px', color: '#333' }}>What Travelers Say</h2>
            <p style={{ color: '#666', fontSize: '1rem' }}>Click the folder to read their stories</p>
          </div>
          
          <div style={{ marginTop: '350px', transform: 'scale(0.9)' }}> 
            <Folder 
              size={3.5} 
              color="#5227FF" 
              items={reviewItems} 
            />
          </div>
      </div>

      <div className="gallery-section">
         <CircularGallery items={galleryItems} bend={3} textColor="black" borderRadius={0.05} />
      </div>

      {/* Footer Section with ID for contact scroll */}
      <div id="contact">
        <Footer />
      </div>

    </div>
  );
};

export default LandingPage;