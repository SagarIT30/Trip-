import React from 'react';
import './PackageInclusions.css';

const PackageInclusions = ({ pkg, tourType = "Standard", travelDate }) => {
  const duration = parseInt(pkg?.duration || 5); // Default 5 days if missing
  const destination = (pkg?.title || "Goa").split(' ')[1] || "Goa"; // Tries to guess city from title

  // --- 1. SMART DATE CALCULATOR ---
  const calculateReturnDate = (startDateString) => {
    if (!startDateString) return "Select Date";
    
    const date = new Date(startDateString);
    // Add duration (minus 1 because if you go 12th to 12th, it's 1 day)
    date.setDate(date.getDate() + (duration - 1)); 
    
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const formattedStartDate = travelDate ? new Date(travelDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : "Date Pending";
  const formattedEndDate = calculateReturnDate(travelDate);

  // --- 2. SMART AIRPORT MAPPING ---
  const getAirport = (city) => {
    const map = {
      Goa: "Dabolim (GOI)",
      Australia: "Sydney Kingsford (SYD)",
      Paris: "Charles de Gaulle (CDG)",
      London: "Heathrow (LHR)",
      Mumbai: "Chhatrapati Shivaji (BOM)",
      Dubai: "Dubai Int (DXB)",
      Thailand: "Suvarnabhumi (BKK)"
    };
    // Default to City Airport if not found
    return map[city] || `${city} Int. Airport`;
  };

  const airportName = getAirport(destination);

  // --- 3. DYNAMIC HOTEL & MEAL DETAILS ---
  const details = {
    Standard: {
      flight: "Economy Class",
      hotel: "Ibis / Ginger Hotel (3 Star)",
      meals: "Breakfast Only"
    },
    Premium: {
      flight: "Economy Class (Front Rows)",
      hotel: "Grand Hyatt / Marriott (4 Star)",
      meals: "Breakfast & Dinner"
    },
    Luxury: {
      flight: "Business Class",
      hotel: "Taj Exotica / Oberoi (5 Star)",
      meals: "All Meals & Unlimited Drinks"
    }
  };

  const current = details[tourType] || details.Standard;

  return (
    <div className={`package-inclusions-card ${tourType.toLowerCase()}`}>
      
      {/* ✈️ FLIGHT SECTION (Ticket Style) */}
      <div className="inclusion-row flight-row">
        <div className="icon-box">✈️</div>
        <div className="inclusion-info" style={{width: '100%'}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <h4>Round Trip Flights Included</h4>
            <span className="sub-tag">{current.flight}</span>
          </div>
          
          <div className="flight-route">
            <div className="route-point">
                <strong>New Delhi (DEL)</strong>
                <span>{formattedStartDate}</span>
            </div>
            <div className="route-arrow">➝ 5h 30m ➝</div>
            <div className="route-point">
                <strong>{airportName}</strong>
                <span>{formattedEndDate}</span>
            </div>
          </div>
          <p style={{fontSize:'12px', marginTop:'5px', color:'#666'}}>Airline: IndiGo / Vistara / Air India</p>
        </div>
      </div>

      {/* 🏨 HOTELS SECTION */}
      <div className="inclusion-row">
        <div className="icon-box">🏨</div>
        <div className="inclusion-info">
          <h4>{tourType} Hotel Stay</h4>
          <p>Stay at <strong>{current.hotel}</strong></p>
          <span className="sub-tag">{duration - 1} Nights / {duration} Days</span>
        </div>
      </div>

      {/* 🍽️ MEALS SECTION */}
      <div className="inclusion-row">
        <div className="icon-box">🍽️</div>
        <div className="inclusion-info">
          <h4>Meals Plan</h4>
          <p>{current.meals}</p>
          <span className="sub-tag">{tourType} Menu</span>
        </div>
      </div>

    </div>
  );
};

export default PackageInclusions;