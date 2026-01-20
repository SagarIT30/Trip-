import React from 'react';
import './Packages.css';
import TiltedCard from './TiltedCard';
import { Link } from 'react-router-dom';

const packagesData = [
  {
    title: "International Holiday Packages",
    description: "Whether it's your first international trip or you have travelled abroad multiple times, planning a holiday to a distant land is always special.",
    items: [
      { name: "Highlights of Thailand", price: "₹71,900", img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=2039&auto=format&fit=crop" },
      { name: "Asian Dhamaka", price: "₹94,800", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1938&auto=format&fit=crop" },
      { name: "Amazing Australia", price: "₹1,49,700", img: "https://images.unsplash.com/photo-1523482580672-01e6f063d84d?q=80&w=2070&auto=format&fit=crop" },
      { name: "Europe For All", price: "₹1,88,500", img: "https://images.unsplash.com/photo-1471623432079-b009d30b6729?q=80&w=2070&auto=format&fit=crop" }
    ]
  },
  {
    title: "India & Around Holiday Packages",
    description: "Travelling abroad for a holiday is a great thing but there isn't anything that beats the diversity of landscapes and cultures in India.",
    items: [
      { name: "Heavenly Himachal", price: "₹30,900", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070&auto=format&fit=crop" },
      { name: "Kerala Delight", price: "₹32,000", img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1932&auto=format&fit=crop" },
      { name: "Andaman Fully Loaded", price: "₹39,000", img: "https://images.unsplash.com/photo-1589330273594-fade1ee91647?q=80&w=2070&auto=format&fit=crop" },
      { name: "Best of Rajasthan", price: "₹47,000", img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1927&auto=format&fit=crop" }
    ]
  },
  { 
    title: "Honeymoon Packages",
    description: "Plan your dream honeymoon with our exclusive packages. Experience luxury, romance, and unforgettable moments.",
    items: [
      { name: "Romantic Bali Getaway", price: "₹1,20,000", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1938&auto=format&fit=crop" },
      { name: "Luxury Maldives Escape", price: "₹2,50,000", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=2065&auto=format&fit=crop" },
      { name: "Stunning Paris Romance", price: "₹1,80,000", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop" },
      { name: "Santorini Dream", price: "₹2,20,000", img: "https://images.unsplash.com/photo-1613395877344-13d4c79e4284?q=80&w=2070&auto=format&fit=crop" }
    ]
  },
  {
    title: "Thomas Cook Specials",
    description: "Watch the beauty of India and the World through a different lens! Begin your next adventure now only with Thomas Cook Special Tour Packages.",
    items: [
      { name: "International Tour Packages", price: "₹37,206", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop" },
      { name: "Domestic Tour Packages", price: "₹42,000", img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=2071&auto=format&fit=crop" },
      { name: "Char Dham", price: "₹1,48,500", img: "https://images.unsplash.com/photo-1566438480900-0609be27a4be?q=80&w=1988&auto=format&fit=crop" },
      { name: "Japan Cherry Blossom", price: "₹2,84,500", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop" }
    ]
  }
];

const Packages = () => {
  // Helper to turn "Asian Dhamaka" -> "asian-dhamaka"
  const createSlug = (name) => {
    return name.toLowerCase().replace(/\s+/g, '-');
  };

  return (
    <div className="packages-container">
      {packagesData.map((section, index) => (
        <div key={index} className="package-section">
          <div className="section-header">
            <h2>{section.title}</h2>
            <p>{section.description} <span className="read-more">read more</span></p>
          </div>
          
          <div className="packages-grid">
            {section.items.map((item, idx) => {
                const linkSlug = createSlug(item.name);
                
                return (
                  // ✅ ALL cards are now links automatically!
                  <Link key={idx} to={`/packages/${linkSlug}`} style={{ textDecoration: 'none', display: 'block' }}>
                    <div className="package-card-wrapper">
                       <div className="card-image-container">
                          <TiltedCard
                              imageSrc={item.img}
                              altText={item.name}
                              captionText="" 
                              containerHeight="220px" 
                              containerWidth="100%"
                              imageHeight="220px"
                              imageWidth="100%"
                              rotateAmplitude={8}
                              scaleOnHover={1.05}
                              showMobileWarning={false}
                              showTooltip={false}
                              displayOverlayContent={false}
                          />
                       </div>

                       <div className="card-details">
                          <h3 className="card-title">{item.name}</h3>
                          <div className="price-block">
                              <span className="price-tag">{item.price}</span>
                              <span className="price-label">Starting Price</span>
                          </div>
                       </div>
                    </div>
                  </Link>
                );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Packages;