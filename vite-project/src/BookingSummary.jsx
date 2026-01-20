import React from 'react';
import './BookingSummary.css';
import { useLocation, useNavigate } from 'react-router-dom';

const BookingSummary = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Get data passed from Calculation Page
  const bookingData = location.state || {
    pkgTitle: "Rajasthan Tour Package",
    date: "14 Jan 2026",
    travellers: "2 Adult",
    totalPrice: 50778
  };

  // Dummy Math for Breakup
  const baseCost = Math.round(bookingData.totalPrice * 0.95);
  const gst = Math.round(bookingData.totalPrice * 0.05);

  return (
    <div className="summary-page">
      
      {/* 1. TOP HEADER (Stepper) */}
      <div className="stepper-container">
        <h2>Book your Holidays in 4 Simple Steps</h2>
        <div className="stepper">
          <div className="step active">
            <div className="circle">1</div>
            <span>Review Booking</span>
          </div>
          <div className="line"></div>
          <div className="step">
            <div className="circle">2</div>
            <span>Sign in</span>
          </div>
          <div className="line"></div>
          <div className="step">
            <div className="circle">3</div>
            <span>Package details</span>
          </div>
          <div className="line"></div>
          <div className="step">
            <div className="circle">4</div>
            <span>Payment</span>
          </div>
        </div>
      </div>

      {/* 2. MAIN CONTENT */}
      <div className="summary-content">
        
        {/* LEFT CARD: Booking Details */}
        <div className="card left-card">
          <h3>Booking Summary</h3>
          <p className="pkg-name">{bookingData.pkgTitle}</p>
          
          <div className="summary-grid">
            <div className="grid-row">
                <span className="label">Starting from</span>
                <span className="value">Joining Direct</span>
            </div>
            <div className="grid-row">
                <span className="label">Tour Type</span>
                <span className="value">GIT</span>
            </div>
            <div className="grid-row">
                <span className="label">Package type</span>
                <span className="value">Standard</span>
            </div>
            <div className="grid-row">
                <span className="label">Date of Travel</span>
                <span className="value">{bookingData.date}</span>
            </div>
            <div className="grid-row">
                <span className="label">No. of Travellers</span>
                <span className="value">{bookingData.travellers}</span>
            </div>
          </div>
        </div>

        {/* RIGHT CARD: Fare Breakup */}
        <div className="card right-card">
          <h3>Fare Break-up</h3>
          
          <div className="fare-row">
            <span>Total Tour Cost</span>
            <span>₹ {baseCost.toLocaleString()}</span>
          </div>
          <div className="fare-row">
            <span>GST @ 5%</span>
            <span>₹ {gst.toLocaleString()}</span>
          </div>
          
          <hr />
          
          <div className="fare-row grand-total">
            <span>Grand Total</span>
            <span>INR {bookingData.totalPrice.toLocaleString()}</span>
          </div>

          {/* Reward Box */}
          <div className="reward-box">
            <h4>Your Rewards</h4>
            <p>Here's what you'll get for your booking</p>
            <div className="edge-tag">
                <span className="bold">EDGE</span> Earn {Math.floor(bookingData.totalPrice / 100)} Loyalty Points ⓘ
            </div>
            <p className="small-text">Edge points will be credited within 60 days of check out</p>
          </div>

          {/* ✅ FIXED: Now navigates to Sign In Page */}
          <button 
            className="continue-btn" 
            onClick={() => navigate('/sign-in', { state: bookingData })}
          >
            Continue
          </button>
        </div>

      </div>
    </div>
  );
};

export default BookingSummary;