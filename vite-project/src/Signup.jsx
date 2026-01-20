import React, { useState } from 'react';
import './SignInPage.css';
import { useLocation, useNavigate } from 'react-router-dom';

const SignInPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Check karo user kahan se aaya (App.jsx ne 'from' bheja tha)
  const previousPage = location.state?.from || '/'; 
  const packageData = location.state || {}; // Agar package data bhi hai

  const [formData, setFormData] = useState({
    name: '', mobile: '', email: '', address: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignIn = () => {
    // 1. Simple Validation
    if (!formData.name || !formData.mobile || !formData.email) {
      alert("❌ Please fill Name, Mobile & Email");
      return;
    }

    // 2. LOGIN SUCCESS MARK KARO
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userMobile', formData.mobile); // Mobile save kar lo reference ke liye

    // 3. DECISION: Kahan jana hai?
    if (previousPage === '/' || previousPage === '/packages') {
       // Agar Home/Packages se aaya tha, toh wahin wapas bhejo
       alert("✅ Login Successful! Continue exploring.");
       navigate(previousPage);
    } else {
       // Agar Booking flow mein tha (Review Package -> Payment), toh Payment par bhejo
       alert("✅ Login Successful! Proceeding to Payment.");
       navigate('/payment', { state: { ...packageData, ...formData } });
    }
  };

  return (
    <div className="signin-page">
      <div className="signin-content">
        <div className="login-card" style={{margin: '100px auto', maxWidth: '500px', padding: '30px', background: 'white', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)'}}> 
            <h2 style={{textAlign: 'center', marginBottom: '20px', color: '#00458f'}}>Login / Guest Details</h2>
            
            <div className="input-group" style={{marginBottom: '15px'}}>
                <label>Name</label>
                <input type="text" name="name" placeholder="Enter Name" onChange={handleChange} style={{width: '100%', padding: '10px'}} />
            </div>

            <div className="input-group" style={{marginBottom: '15px'}}>
                <label>Mobile Number</label>
                <input type="number" name="mobile" placeholder="Mobile Number" onChange={handleChange} style={{width: '100%', padding: '10px'}} />
            </div>

            <div className="input-group" style={{marginBottom: '15px'}}>
                <label>Email ID</label>
                <input type="email" name="email" placeholder="Email Address" onChange={handleChange} style={{width: '100%', padding: '10px'}} />
            </div>
            
            <button 
                onClick={handleSignIn}
                style={{
                    width: '100%', padding: '12px', background: '#00458f', color: 'white', 
                    border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer'
                }}
            >
                Login & Continue
            </button>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;