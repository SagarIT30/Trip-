import React, { useEffect } from 'react'; // ✅ Added useEffect
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'; // ✅ Added Hooks

// Import Pages & Components
import LandingPage from './LandingPage';
import PackageDetails from './PackageDetails';
import BookingPage from './BookingPage';
import BookingSummary from './BookingSummary';
import SignInPage from './SignInPage';
import PaymentPage from './PaymentPage';
import CreateTrip from './CreateTrip';
import TripResults from './TripResults';
import ReviewPackage from './ReviewPackage';
import Readmore from './Readmore';
import Signup from './Signup';
import Login from './Login';  
// import SuccessPage from './SuccessPage'; 
import Footer from './Footer';

function App() {
  const navigate = useNavigate(); // ✅ Logic ke liye zaroori
  const location = useLocation(); // ✅ Logic ke liye zaroori

  // ✅ LOGIC ADDED: Global Click Guard
  useEffect(() => {
    const handleGlobalClick = (e) => {
      // 1. Agar user Logged In hai -> Allow click
      if (localStorage.getItem('isLoggedIn') === 'true') return;

      // 2. Agar user pehle se Login/Signup pages par hai -> Allow click
      const path = window.location.pathname;
      if (path === '/login' || path === '/sign-up' || path === '/sign-in') return;

      // 3. Agar Navbar/Footer hai (Optional protection) -> Allow click
      // if (e.target.closest('.navbar') || e.target.closest('.footer')) return;

      // 4. Baaki jagah click kiya? -> ROKO aur Login par bhejo
      e.stopPropagation();
      e.preventDefault();

      alert("🔒 Please Login to Continue!");
      
      // User ko '/login' (OTP Page) par bhej rahe hain
      navigate('/login', { state: { from: location.pathname } });
    };

    // 'true' means capture phase (Sabse pehle pakdega)
    document.addEventListener('click', handleGlobalClick, true);

    return () => {
      document.removeEventListener('click', handleGlobalClick, true);
    };
  }, [navigate, location]);

  return (
    <div
      className="app-container"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      {/* Content Wrapper */}
      <div style={{ flex: 1 }}>
        <Routes>

          {/* --- Main Pages --- */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/create-trip" element={<CreateTrip />} />
          <Route path="/trip-results/:destination" element={<TripResults />} />
          <Route path="/sign-up" element={<Signup />} />
          <Route path="/login" element={<Login />} /> {/* ✅ Fixed Login Route */}

          {/* --- Package Details Flow --- */}
          <Route path="/read-more/:id" element={<Readmore />} />
          <Route path="/packages/:slug" element={<PackageDetails />} />

          {/* --- Booking Flow --- */}
          <Route path="/book/:packageId" element={<BookingPage />} />
          <Route path="/booking-summary" element={<BookingSummary />} />
          <Route path="/sign-in" element={<SignInPage />} /> {/* Use SignInPage for login */}
          <Route path="/review-package" element={<ReviewPackage />} />
          <Route path="/payment" element={<PaymentPage />} />

          {/* 404 Page */}
          <Route
            path="*"
            element={
              <div style={{ padding: 50, textAlign: 'center' }}>
                <h1>404 - Page Not Found</h1>
              </div>
            }
          />

        </Routes>
      </div>

      {/* Footer (optional) */}
      {/* <Footer /> */}
    </div>
  );
}

export default App;