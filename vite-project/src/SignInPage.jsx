import React, { useState } from 'react'; // ✅ Step 1: useState import kiya
import './SignInPage.css';
import { useLocation, useNavigate } from 'react-router-dom';

const SignInPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Pichle page se aaya hua package data (Price, Date, etc.)
  const bookingData = location.state || {}; 

  // ✅ Step 2: User Details ke liye State banayi
  const [userDetails, setUserDetails] = useState({
    name: '',
    surname: '',
    mobile: '',
    email: '',
    address: ''
  });

  // ✅ Step 3: Input handle karne ka function
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSignIn = () => {
    // Validation: Check karein ki fields khali na ho
    if (!userDetails.name || !userDetails.mobile || !userDetails.email) {
      alert("Please fill in all mandatory fields (Name, Mobile, Email)");
      return;
    }

    // ✅ Step 4: Purana Data (Package) + Naya Data (User) mix karke aage bhejein
    const finalData = { ...bookingData, ...userDetails };
    
    console.log("Saving Data & Going to Review:", finalData); // Console mein check karein
    navigate('/review-package', { state: finalData });
  };

  return (
    <div className="signin-page">
      
      {/* 1. TOP STEPPER */}
      <div className="stepper-container">
        <h2>Book your Holidays in 3 Simple Steps</h2>
        <div className="stepper">
          <div className="step completed"><div className="circle">✓</div><span>Review Booking</span></div>
          <div className="line active"></div>
          <div className="step active"><div className="circle">2</div><span>Sign in</span></div>
          <div className="line"></div>
          <div className="step"><div className="circle">3</div><span>Package details</span></div>
          <div className="line"></div>
          <div className="step"><div className="circle">4</div><span>Payment</span></div>
        </div>
      </div>

      {/* 2. MAIN CONTENT */}
      <div className="signin-content">
        
        <div className="login-card" style={{margin: '0 auto', maxWidth: '600px'}}> 
            <h3>Registered User</h3>
            <p className="sub-text">Enter your details to sign in</p>
            
            {/* ✅ Step 5: Har input mein name, value aur onChange lagaya */}
            
            <div className="input-group">
                <label>Name</label>
                <input 
                    type="text" 
                    name="name"
                    placeholder="Enter Name" 
                    value={userDetails.name}
                    onChange={handleChange}
                />
            </div>

            <div className="input-group">
                <label>Surname</label>
                <input 
                    type="text" 
                    name="surname"
                    placeholder="Enter Surname" 
                    value={userDetails.surname}
                    onChange={handleChange}
                />
            </div>

            <div className="input-group">
                <label>Mobile Number</label>
                <input 
                    type="text" 
                    name="mobile"
                    placeholder="Enter Mobile Number" 
                    value={userDetails.mobile}
                    onChange={handleChange}
                />
            </div>

            <div className="input-group">
                <label>Email ID</label>
                <input 
                    type="email" 
                    name="email"
                    placeholder="Enter Email Address" 
                    value={userDetails.email}
                    onChange={handleChange}
                />
            </div>

            <div className="input-group">
                <label>Address</label>
                <input 
                    type="text" 
                    name="address"
                    placeholder="Enter Address" 
                    value={userDetails.address}
                    onChange={handleChange}
                />
            </div>
            
            <button 
                className="login-btn" 
                onClick={handleSignIn}
            >
                Sign In & Continue
            </button>
        </div>

      </div>
    </div>
  );
};

export default SignInPage;