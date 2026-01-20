import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HotelCardItem from './HotelCardItem';
import PlaceCardItem from './PlaceCardItem';

const ViewTrip = () => {
  const [tripData, setTripData] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem('trip');
    if (data) {
      const cleanData = data.replace(/```json/g, '').replace(/```/g, '');
      try {
        setTripData(JSON.parse(cleanData));
      } catch (e) {
        console.error("Error parsing JSON", e);
      }
    }
  }, []);

  if (!tripData) {
    return (
      <div className='p-10 text-center'>
        <h2 className='text-2xl font-bold'>No Trip Found!</h2>
        <Link to="/create-trip">
            <button className='mt-5 bg-black text-white p-3 rounded-lg'>Create a Trip</button>
        </Link>
      </div>
    );
  }

  // Helpers
  const hotels = tripData?.tripData?.hotels || tripData?.hotels;
  const itinerary = tripData?.tripData?.itinerary || tripData?.itinerary;
  const userSelection = tripData?.userSelection;

  // Title Logic
  const locationName = userSelection?.location?.label || tripData?.location || "Your Dream Trip";

  return (
    <div className='p-10 md:px-20 lg:px-44 xl:px-56'>
      
      {/* 1. HERO SECTION */}
      <div className='relative'>
        <img 
            src="https://loremflickr.com/1200/400/travel,beach,mountain" 
            // ✅ FIX: 'h-[340px]' ko 'h-85' kar diya (Warning Removed)
            className='h-85 w-full object-cover rounded-xl'
            alt="Trip Banner"
        />
        <div className='absolute bottom-5 left-5 bg-white/80 p-3 rounded-xl shadow-lg backdrop-blur-sm'>
            <h1 className='font-bold text-3xl text-black'>
                Trip to {locationName} 🌴
            </h1>
        </div>
      </div>

      <div className='flex gap-5 mt-5'>
         <span className='p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-xs md:text-md'>
            📅 {userSelection?.noOfDays} Days
         </span>
         <span className='p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-xs md:text-md'>
            💰 {userSelection?.budget} Budget
         </span>
         <span className='p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-xs md:text-md'>
            🥂 {userSelection?.traveler} Travelers
         </span>
      </div>

      {/* 2. HOTELS SECTION */}
      <h2 className='font-bold text-xl mt-10 mb-5'>Hotel Recommendations</h2>
      <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5'>
        {hotels?.map((hotel, index) => (
            <HotelCardItem key={index} hotel={hotel} />
        ))}
      </div>

      {/* 3. ITINERARY SECTION */}
      <h2 className='font-bold text-xl mt-10 mb-5'>Places to Visit</h2>
      <div>
        {itinerary?.map((dayPlan, index) => (
           <div key={index} className='mt-5'>
              <h3 className='font-medium text-lg'>Day {dayPlan.day}</h3>
              <div className='grid md:grid-cols-2 gap-5'>
                 {dayPlan.plan?.map((place, i) => (
                    <PlaceCardItem key={i} place={place} />
                 ))}
              </div>
           </div>
        ))}
      </div>
    </div>
  );
};

export default ViewTrip;