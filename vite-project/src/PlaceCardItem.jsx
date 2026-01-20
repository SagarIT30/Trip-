import React from 'react';
import { Link } from 'react-router-dom';

function PlaceCardItem({ place }) {

  // 1. SMART DATA FETCHING (AI alag-alag naam use karta hai, hum sab check karenge)
  const placeName = place?.placeName || place?.place_name || "Unknown Place";
  
  const details = place?.["Place Details"] || place?.details || place?.description || "No details available";
  
  const timeToTravel = place?.["Time t travel"] || place?.time_to_travel || place?.time || "Time not specified";
  
  const ticketPrice = place?.["Ticket Pricing"] || place?.ticket_pricing || place?.price || "Free";

  // 2. Random Image Logic
  const photoUrl = `https://loremflickr.com/500/320/goa,travel,nature?random=${placeName}`;

  return (
    <Link to={`https://www.google.com/maps/search/?api=1&query=${placeName}`} target='_blank'>
        <div className='border rounded-xl p-3 mt-2 flex gap-5 hover:scale-105 transition-all shadow-sm cursor-pointer h-full bg-white'>
            <img 
                src={photoUrl}
                // ✅ FIX: 'min-w-[120px]' ko 'min-w-30' kar diya (Warning Gone)
                className='w-32 h-32 rounded-xl object-cover min-w-30'
                alt={placeName}
            />
            <div className='flex flex-col gap-2'>
                <h2 className='font-bold text-lg'>{placeName}</h2>
                
                {/* Description */}
                <p className='text-sm text-gray-500 line-clamp-2'>{details}</p>
                
                {/* Time & Price Section */}
                <div className='flex flex-col gap-1 mt-1'>
                    <h2 className='text-sm font-medium text-blue-600'>
                        🕙 {timeToTravel}
                    </h2>
                    {/* <h2 className='text-sm font-medium text-green-600'>
                        🎟️ {ticketPrice}
                    </h2> */}
                </div>
            </div>
        </div>
    </Link>
  );
}

export default PlaceCardItem;