import React, { useState } from 'react';
import './CreateTrip.css';
import { useNavigate } from 'react-router-dom';

const CreateTrip = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    destination: '',
    days: '',
    budget: 'Moderate', // Hidden default
    travelers: 'Couple' // Hidden default
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.destination || !formData.days) {
      alert("Please fill in destination and days!");
      return;
    }

    // Clean up the destination input (e.g., " Paris " -> "paris")
    const destinationSlug = formData.destination.toLowerCase().trim().replace(/\s+/g, '-');

    // Navigate to the Trip Results Page
    navigate(`/trip-results/${destinationSlug}`, { state: formData });
  };

  return (
    <div className="create-trip-container">
      
      <div className="form-wrapper">
        <h1 className="gradient-text">Plan Your Journey 🏕️</h1>
        <p className="sub-heading">Tell us your preferences and we'll craft the perfect plan.</p>

        <form onSubmit={handleSubmit} className="trip-form">
          
          {/* 1. Destination */}
          <div className="form-group">
            <label>Where to?</label>
            <input 
              type="text" 
              name="destination"
              placeholder="e.g. Paris, London, Mumbai" 
              value={formData.destination}
              onChange={handleChange}
            />
          </div>

          {/* 2. Days */}
          <div className="form-group">
            <label>How many days?</label>
            <input 
              type="number" 
              name="days"
              placeholder="e.g. 3" 
              value={formData.days}
              onChange={handleChange}
            />
          </div>

          {/* REMOVED Budget & Travelers Sections */}

          <button type="submit" className="generate-btn">Generate Trip 🚀</button>

        </form>
      </div>
    </div>
  );
};

export default CreateTrip;