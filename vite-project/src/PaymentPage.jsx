import React, { useState } from 'react';
import './PaymentPage.css';
import { useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'; // ✅ 1. SweetAlert Import kiya

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Data from previous pages
  const bookingData = location.state || {
    name: "Test User",
    surname: "Demo",
    email: "test@demo.com",
    mobile: "9999999999",
    address: "Mumbai, India",
    pkgTitle: "Rajasthan Tour Package",
    date: "14 Jan 2026",
    travellers: "2 Adult",
    totalPrice: 50778
  };

  const [paymentMethod, setPaymentMethod] = useState('card');

  // ✅ FUNCTION TO SAVE DATA & SHOW MESSAGE
  const handlePayment = async () => {
    try {
      console.log("Sending Data to Backend:", bookingData);

      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });

      const result = await response.json();

      if (response.ok) {
        // ✅ 2. Yahan wo Professional Message aayega
        Swal.fire({
            title: 'Payment Successful!',
            text: 'Your complete package tickets will be sent to your registered mobile number shortly.',
            icon: 'success',
            confirmButtonText: 'OK',
            confirmButtonColor: '#28a745' // Green button
        }).then((result) => {
            // Message padhne ke baad Home Page par bhejo
            if (result.isConfirmed) {
                navigate('/'); 
            }
        });

      } else {
        // Error Message
        Swal.fire({
            title: 'Booking Failed',
            text: result.error || 'Something went wrong.',
            icon: 'error'
        });
      }

    } catch (error) {
      console.error("Error:", error);
      Swal.fire({
        title: 'Server Error',
        text: 'Make sure Backend is running.',
        icon: 'error'
    });
    }
  };

  return (
    <div className="payment-page">
      <div className="stepper-container">
        <h2>Book your Holidays in 4 Simple Steps</h2>
        <div className="stepper">
          <div className="step completed"><div className="circle">✓</div><span>Review</span></div>
          <div className="line active"></div>
          <div className="step completed"><div className="circle">✓</div><span>Sign in</span></div>
          <div className="line active"></div>
          <div className="step completed"><div className="circle">✓</div><span>Details</span></div>
          <div className="line active"></div>
          <div className="step active"><div className="circle">3</div><span>Payment</span></div>
        </div>
      </div>

      <div className="payment-content">
        <div className="payment-card">
            <h3>Select Payment Method</h3>
            <div className="payment-tabs">
                <button className={paymentMethod === 'card' ? 'active' : ''} onClick={() => setPaymentMethod('card')}>Credit / Debit Card</button>
                <button className={paymentMethod === 'upi' ? 'active' : ''} onClick={() => setPaymentMethod('upi')}>UPI</button>
            </div>

            <div className="payment-body">
                {paymentMethod === 'card' && (
                    <div className="card-form">
                        <div className="input-group">
                            <label>Card Number</label>
                            <input type="text" placeholder="XXXX XXXX XXXX XXXX" maxLength="16" />
                        </div>
                        <div className="row">
                            <div className="input-group">
                                <label>Expiry Date</label>
                                <input type="text" placeholder="MM / YY" />
                            </div>
                            <div className="input-group">
                                <label>CVV</label>
                                <input type="password" placeholder="123" maxLength="3" />
                            </div>
                        </div>
                        <div className="input-group">
                            <label>Name on Card</label>
                            <input type="text" placeholder="Enter Name" />
                        </div>
                        <button className="pay-now-btn" onClick={handlePayment}>
                            Pay ₹ {bookingData.totalPrice?.toLocaleString()}
                        </button>
                    </div>
                )}

                {paymentMethod === 'upi' && (
                    <div className="upi-form">
                        <p>Enter your Virtual Payment Address (VPA)</p>
                        <div className="input-group">
                            <input type="text" placeholder="username@bank" />
                        </div>
                        <button className="pay-now-btn" onClick={handlePayment}>
                            Verify & Pay ₹ {bookingData.totalPrice?.toLocaleString()}
                        </button>
                    </div>
                )}
            </div>
        </div>

        <div className="summary-sidebar">
            <h3>Booking Summary</h3>
            <p className="pkg-title">{bookingData.pkgTitle}</p>
            <hr />
            <div className="summary-row">
                <span>Name</span>
                <strong>{bookingData.name} {bookingData.surname}</strong>
            </div>
            <div className="summary-row">
                <span>Mobile</span>
                <strong>{bookingData.mobile}</strong>
            </div>
            <div className="summary-row">
                <span>Travel Date</span>
                <strong>{bookingData.date}</strong>
            </div>
            <div className="summary-row">
                <span>Total Amount</span>
                <span className="amount">₹ {bookingData.totalPrice?.toLocaleString()}</span>
            </div>
            <div className="secure-badge">🔒 100% Secure Payment</div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;