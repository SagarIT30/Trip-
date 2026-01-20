import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom'; // ✅ useLocation added
import emailjs from '@emailjs/browser'; 
import './Login.css'; 

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation(); // ✅ Pichla page track karne ke liye

  // Agar koi previous page nahi hai, toh default '/' (Home) par jao
  const from = location.state?.from || '/';

  const [step, setStep] = useState('email'); 
  const [email, setEmail] = useState('');    
  const [otp, setOtp] = useState('');        
  const [generatedOtp, setGeneratedOtp] = useState(''); 
  const [loading, setLoading] = useState(false);

  // --- SEND EMAIL ---
  const handleSendCode = (e) => {
    e.preventDefault(); 
    if(!email) {
      alert("Please enter an email address!");
      return;
    }

    setLoading(true);

    // 1. Generate OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);

    // 2. Email Params
    const templateParams = {
      to_email: email,
      otp: code,
    };

    // 3. EmailJS Keys
    const serviceId = "service_1smdxj6";      
    const templateId = "template_3j8n6in";    
    const publicKey = "4emHVWm7UhwhVUoqT";    

    // 4. Send
    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then((response) => {
        alert(`Code sent to ${email}. Check your Gmail!`);
        setStep('otp'); 
        setLoading(false);
      }, (err) => {
        console.log('FAILED...', err);
        alert("Email Failed. Check Console.");
        setLoading(false);
      });
  };

  // --- VERIFY CODE ---
  const handleVerifyCode = (e) => {
    e.preventDefault();
    if(otp === generatedOtp) {
      
      // ✅ 1. Login Save Karo (Nahi toh App.js wapas rok dega)
      localStorage.setItem('isLoggedIn', 'true');
      
      alert("✅ Login Successful! Continuing your work...");

      // ✅ 2. User ko WAPAS wahin bhejo jahan se wo aaya tha
      navigate(from); 

    } else {
      alert("Invalid Code. Please try again.");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-box">
        
        {step === 'email' && (
          <>
            <div className="login-header">
              <h2>Email Verification</h2>
              <p>Enter your email to receive a code.</p>
            </div>
            <form className="login-form">
              <div className="input-field-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)} 
                />
              </div>
              <button onClick={handleSendCode} className="btn-submit" disabled={loading}>
                {loading ? "Sending..." : "Send Verification Code"}
              </button>
            </form>
          </>
        )}

        {step === 'otp' && (
          <>
            <div className="login-header">
              <h2>Enter Code</h2>
              <p>We sent a code to <b>{email}</b></p>
            </div>
            <form className="login-form">
              <div className="input-field-group">
                <label>Verification Code</label>
                <input 
                  type="text" 
                  placeholder="6-digit code"
                  maxLength="6"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
              </div>
              <button onClick={handleVerifyCode} className="btn-submit">
                Verify & Login
              </button>
              <p className="bottom-text" style={{cursor: 'pointer'}} onClick={() => setStep('email')}>
                Change Email
              </p>
            </form>
          </>
        )}

      </div>
    </div>
  );
};

export default Login;