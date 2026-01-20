import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PackageInclusions from './PackageInclusions';
import './BookingSummary.css'; // Re-using existing CSS for Stepper/Layout

const ReviewPackage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get data passed from Sign In Page
  const bookingData = location.state || {};

  return (
    <div className="summary-page">
      
      {/* --- Stepper (Step 3 Active) --- */}
      <div className="stepper-container">
        <h2>Book your Holidays in 3 Simple Steps</h2>
        <div className="stepper">
          <div className="step completed">
            <div className="circle">✓</div>
            <span>Review Booking</span>
          </div>
          <div className="line active"></div>
          <div className="step completed">
            <div className="circle">✓</div>
            <span>Sign in</span>
          </div>
          <div className="line active"></div>
          <div className="step active">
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

      {/* --- Main Content --- */}
      <div className="summary-content" style={{ display: 'block', maxWidth: '800px', margin: '0 auto' }}>
        
        <div className="card">
          <h3>Final Package Review</h3>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            Please review the inclusions for <strong>{bookingData.pkgTitle}</strong> before proceeding to payment.
          </p>

          {/* ✅ Reusing the Inclusions Component */}
          <PackageInclusions pkg={bookingData} tourType={bookingData.tourType} />

          <div className="fare-row grand-total" style={{ marginTop: '30px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
            <span>Amount to Pay</span>
            <span>INR {bookingData.totalPrice?.toLocaleString()}</span>
          </div>

          <button 
            className="continue-btn" 
            style={{ marginTop: '20px', width: '100%' }}
            onClick={() => navigate('/payment', { state: bookingData })}
          >
            Proceed to Payment ➝
          </button>
        </div>

      </div>
      // Inside src/ReviewPackage.jsx

// ... code ...

{/* ✅ PASS THE DATE HERE */}
<PackageInclusions 
    pkg={bookingData} 
    tourType={bookingData.tourType} 
    travelDate={bookingData.date}  
/>

// ... code ...
    </div>
  );
};

// ⚠️ THIS LINE IS CRITICAL. IF MISSING, YOU GET THE ERROR.
export default ReviewPackage;