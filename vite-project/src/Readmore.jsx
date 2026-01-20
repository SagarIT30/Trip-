import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Readmore.css'; // We will create this next

const Readmore = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Data passed from TripResults
  const { pkg } = location.state || {};
  const [activeTab, setActiveTab] = useState('itinerary');

  if (!pkg) return <div className="error-msg">No Package Data Found</div>;

  return (
    <div className="readmore-page">
      
      {/* 1. HERO SECTION (Big Image) */}
      <div className="hero-section" style={{ backgroundImage: `url(${pkg.img})` }}>
        <div className="hero-overlay">
          <h1>{pkg.title}</h1>
          <p>{pkg.duration} • {pkg.type} Package</p>
        </div>
      </div>

      <div className="details-container">
        
        {/* LEFT SIDE: Information */}
        <div className="details-content">
          
          {/* Tabs */}
          <div className="details-tabs">
            <button className={activeTab === 'itinerary' ? 'active' : ''} onClick={() => setActiveTab('itinerary')}>Itinerary</button>
            <button className={activeTab === 'hotel' ? 'active' : ''} onClick={() => setActiveTab('hotel')}>Hotel Details</button>
            <button className={activeTab === 'policy' ? 'active' : ''} onClick={() => setActiveTab('policy')}>Policies</button>
          </div>

          {/* TAB CONTENT */}
          <div className="tab-content">
            
            {/* ITINERARY TAB */}
            {activeTab === 'itinerary' && (
              <div className="itinerary-list">
                <h3>Day-wise Plan</h3>
                
                <div className="day-card">
                  <div className="day-number">Day 1</div>
                  <div className="day-info">
                    <h4>Arrival & Leisure</h4>
                    <p>Pick up from Airport. Check-in to your hotel. Spend the evening exploring nearby markets or relaxing at the beach/hotel.</p>
                  </div>
                </div>

                <div className="day-card">
                  <div className="day-number">Day 2</div>
                  <div className="day-info">
                    <h4>City Sightseeing Tour</h4>
                    <p>After breakfast, visit famous landmarks. Full day guided tour including lunch at a famous local restaurant.</p>
                  </div>
                </div>

                <div className="day-card">
                  <div className="day-number">Day 3</div>
                  <div className="day-info">
                    <h4>Adventure & Activities</h4>
                    <p>Head out for water sports or mountain hiking depending on the location. Evening cruise dinner included.</p>
                  </div>
                </div>
                
                <div className="day-card">
                  <div className="day-number">Day 4</div>
                  <div className="day-info">
                    <h4>Departure</h4>
                    <p>Breakfast at hotel. Transfer to airport with sweet memories.</p>
                  </div>
                </div>

              </div>
            )}

            {/* HOTEL TAB */}
            {activeTab === 'hotel' && (
              <div className="hotel-details">
                <h3>Your Stay</h3>
                <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80" alt="Hotel" className="hotel-img" />
                <h4>Grand Hyatt / Marriott (4 Star)</h4>
                <p>Enjoy a luxurious stay with amenities like Swimming Pool, Free WiFi, Gym, and Complimentary Breakfast.</p>
                <ul className="amenities-list">
                    <li>🏊‍♂️ Swimming Pool</li>
                    <li>📶 Free Wifi</li>
                    <li>🍳 Free Breakfast</li>
                    <li>🏋️ Gym Access</li>
                </ul>
              </div>
            )}

            {/* POLICY TAB */}
            {activeTab === 'policy' && (
              <div className="policies">
                <h3>Cancellation Policy</h3>
                <ul>
                    <li>✅ Free cancellation up to 7 days before travel.</li>
                    <li>⚠️ 50% refund if cancelled within 3-7 days.</li>
                    <li>❌ No refund if cancelled within 48 hours.</li>
                </ul>
                <h3 style={{marginTop: '20px'}}>Inclusions</h3>
                <ul>
                    <li>✈️ Round Trip Flights</li>
                    <li>🏨 4-Star Hotel Stay</li>
                    <li>🍽️ Daily Breakfast & Dinner</li>
                    <li>🚕 Airport Transfers</li>
                </ul>
              </div>
            )}

          </div>
        </div>

        {/* RIGHT SIDE: Price Card (Sticky) */}
        <div className="details-sidebar">
          <div className="sidebar-card">
             <span className="price-label">Starting from</span>
             <h2 className="price-tag">₹ {pkg.price.toLocaleString()}</h2>
             <p className="per-person">per person on twin sharing</p>

             <hr />
             
             <div className="sidebar-features">
                <span>📅 {pkg.duration}</span>
                <span>✈️ Flights Included</span>
                <span>⭐ 4 Star Hotels</span>
             </div>

             <button 
                className="book-now-btn"
                onClick={() => navigate(`/book/${pkg.id}`, { state: { pkgTitle: pkg.title, totalPrice: pkg.price, duration: 4 } })}
             >
                Proceed to Booking
             </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Readmore;