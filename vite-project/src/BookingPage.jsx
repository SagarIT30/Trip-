import React, { useState } from 'react';
import './BookingPage.css';
import { useLocation, useNavigate } from 'react-router-dom';

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // ✅ FIX: Handle data coming from TripResults (uses totalPrice) vs Defaults
  const stateData = location.state || {};
  const pkg = {
    title: stateData.pkgTitle || stateData.title || "Rajasthan Tour Package",
    price: stateData.totalPrice || stateData.price || "19,300",
    originalPrice: stateData.originalPrice || "21,444",
    id: stateData.id || 1
  };

  // State
  const [adults, setAdults] = useState(2);
  const [childWithBed, setChildWithBed] = useState(0);
  const [childWithoutBed, setChildWithoutBed] = useState(0);
  const [infant, setInfant] = useState(0);
  const [travelDate, setTravelDate] = useState("");
  
  // Calculation State
  const [totalPrice, setTotalPrice] = useState(0);
  const [isCalculated, setIsCalculated] = useState(false);

  // Counter Helpers
  const increment = (setter, value) => setter(value + 1);
  const decrement = (setter, value) => value > 0 && setter(value - 1);

  // Calculate Logic
  const handleCalculate = () => {
    // ✅ Safe conversion: handles both Number (from prop) and String (from default)
    const priceString = pkg.price ? pkg.price.toString() : "0";
    const basePrice = parseInt(priceString.replace(/[^0-9]/g, ''), 10);
    
    const adultCost = adults * basePrice;
    const childBedCost = childWithBed * (basePrice * 0.9);
    const childNoBedCost = childWithoutBed * (basePrice * 0.7);
    
    const finalAmount = adultCost + childBedCost + childNoBedCost;
    setTotalPrice(Math.round(finalAmount));
    setIsCalculated(true);
  };

  return (
    <div className="booking-page-container">
      
      <div className="booking-tabs">
        <button className="tab active">Calculate Price</button>
        {/* <button className="tab">Overview</button> */}
        {/* <button className="tab">Itinerary</button> */}
      </div>

      <div className="booking-content">
        
        {/* LEFT SIDE */}
        <div className="booking-form-section">
          <h3>Fill in your details.</h3>

          <div className="form-row">
            <label>Tour Type</label>
            <select className="form-select">
              <option>Standard</option>
              <option>Premium</option>
              <option>Luxury</option>
            </select>
          </div>

          {/* Travellers Grid */}
          <div className="form-row travellers-row">
            <label>Travellers</label>
            <div className="travellers-grid">
              <div className="counter-box">
                <span>Adult</span>
                <div className="counter-controls">
                  <button onClick={() => decrement(setAdults, adults)}>-</button>
                  <span className="count">{adults}</span>
                  <button onClick={() => increment(setAdults, adults)}>+</button>
                </div>
                <small>12+ yrs</small>
              </div>
              <div className="counter-box">
                <span>Child (With bed)</span>
                <div className="counter-controls">
                  <button onClick={() => decrement(setChildWithBed, childWithBed)}>-</button>
                  <span className="count">{childWithBed}</span>
                  <button onClick={() => increment(setChildWithBed, childWithBed)}>+</button>
                </div>
                <small>Below 12 yrs</small>
              </div>
              <div className="counter-box">
                <span>Child (No bed)</span>
                <div className="counter-controls">
                  <button onClick={() => decrement(setChildWithoutBed, childWithoutBed)}>-</button>
                  <span className="count">{childWithoutBed}</span>
                  <button onClick={() => increment(setChildWithoutBed, childWithoutBed)}>+</button>
                </div>
                <small>Below 12 yrs</small>
              </div>
               <div className="counter-box">
                <span>Infant</span>
                <div className="counter-controls">
                  <button onClick={() => decrement(setInfant, infant)}>-</button>
                  <span className="count">{infant}</span>
                  <button onClick={() => increment(setInfant, infant)}>+</button>
                </div>
                <small>0-2 yrs</small>
              </div>
            </div>
          </div>

          <div className="room-row">
             <span className="room-label">Room 1</span>
             <button className="add-room-btn">+ Add Room</button>
          </div>

          <div className="form-row">
            <label>Date of Travel</label>
            <input type="date" className="form-input" onChange={(e) => setTravelDate(e.target.value)} />
          </div>

          <div className="form-row">
            <label>Contact Details</label>
            <div className="contact-inputs">
              <input type="text" placeholder="Mobile Number" className="form-input" />
              <input type="email" placeholder="Email ID" className="form-input" />
            </div>
          </div>

          {/* Logic Switch */}
          {!isCalculated ? (
             <button className="calculate-btn" onClick={handleCalculate}>Calculate Package Price</button>
          ) : (
             <div className="calculated-section">
                
                {/* 1. Blue Total Banner */}
                <div className="total-price-banner">
                    <div className="banner-content">
                        <span className="total-label">Total Price</span>
                        <span className="total-amount">₹ {totalPrice.toLocaleString()}</span>
                        <span className="gst-note">(Including GST)</span>
                    </div>
                    <button className="view-breakup">View Fare Breakup</button>
                </div>

                {/* 5. Payment Selection */}
                <div className="payment-selection">
                    <p className="payment-label">Select Payment Amount</p>
                    <div className="payment-box">
                        <label className="payment-option">
                            <input type="checkbox" defaultChecked />
                            <span className="pay-text">Pay Full Amount</span>
                        </label>
                        <div className="payment-amount">₹ {totalPrice.toLocaleString()}</div>
                    </div>
                </div>

             </div>
          )}

          {/* <div className="bottom-links">
            <a href="#">Payment terms</a>
            <a href="#">Cancellation Policy</a>
            <a href="#">Terms & Conditions</a>
          </div> */}
 <div className="bottom-links">
            {/* Tooltip Message 'data-tooltip' ke andar likhein */}
            <a href="#" className="tooltip" data-tooltip="Full payment is required 48 hours before the trip starts.">
              Payment terms
            </a>
            
            <a href="#" className="tooltip" data-tooltip="Free cancellation up to 7 days before travel. 50% refund thereafter.">
              Cancellation Policy
            </a>
            
            <a href="#" className="tooltip" data-tooltip="Standard travel agency rules and regulations apply.">
              Terms & Conditions
            </a>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="booking-sidebar">
          <div className="price-card">
             <div className="price-header">
                {!isCalculated ? (
                    <>
                        <span className="strike-price">₹ {pkg.originalPrice}</span>
                        <span className="final-price">₹ {pkg.price}</span>
                        <span className="per-adult">Starting price per adult</span>
                    </>
                ) : (
                    <>
                        <div className="summary-row"><span>Tour Type:</span> <strong>Standard</strong></div>
                        <div className="summary-row"><span>No of Traveller:</span> <strong>{adults + childWithBed}</strong></div>
                        <div className="summary-row"><span>Date:</span> <strong>{travelDate || "14 Jan 2026"}</strong></div>
                        <hr style={{margin:'15px 0', opacity:0.2}}/>
                        <span className="final-price">₹ {totalPrice.toLocaleString()}</span>
                    </>
                )}
             </div>
             
             
             
             {/* Updated Book Online Button */}
             <button 
                className="book-online-btn" 
                onClick={() => navigate('/booking-summary', { 
                    state: { 
                        pkgTitle: pkg.title, 
                        date: travelDate || "Selected Date",
                        travellers: `${adults} Adult, ${childWithBed + childWithoutBed} Child`,
                        totalPrice: totalPrice 
                    } 
                })}
             >
                Book Online
             </button>

             {/* <div className="loyalty-points"><span className="edge-logo">EDGE</span> Earn {Math.floor(totalPrice/100) || 193} Loyalty Points ⓘ</div> */}
          </div>

          {/* <div className="sidebar-actions">
             <button className="action-link">⬇ Download PDF</button>
             <div className="icon-actions"><span>Compare</span> | <span>Share</span></div>
          </div> */}

          <div className="sidebar-assist">
             {/* <p>Get our assistance for easy booking</p> */}
             {/* <button className="call-btn">📞 Want us to call you?</button> */}
             <p className="toll-free">Call us at (Toll Free No.) <br/> <strong>1800-2099-100</strong></p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BookingPage;