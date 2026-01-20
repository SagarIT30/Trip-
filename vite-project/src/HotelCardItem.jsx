import React from 'react';
import { Link } from 'react-router-dom';

function HotelCardItem({ hotel }) {

  // Smart Checks
  const hotelName = hotel?.HotelName || hotel?.hotelName || "Unknown Hotel";
  const hotelAddress = hotel?.["Hotel address"] || hotel?.address || "Address not available";
  const price = hotel?.Price || hotel?.price || "Price not listed";
  const rating = hotel?.rating || hotel?.Rating || "N/A";

  // Random Image Logic
  const photoUrl = `https://loremflickr.com/500/320/hotel,bedroom,resort?random=${hotelName}`;

  return (
    <Link to={`https://www.google.com/maps/search/?api=1&query=${hotelName},${hotelAddress}`} target='_blank'>
      <div className='hover:scale-105 transition-all cursor-pointer border rounded-xl p-3 shadow-md h-full bg-white flex flex-col'>
        <img 
          src={photoUrl} 
          className='rounded-xl h-45 w-full object-cover' 
          alt={hotelName}
        />
        <div className='my-3 flex flex-col gap-2'>
          <h2 className='font-bold text-lg leading-tight'>{hotelName}</h2>
          
          <h2 className='text-xs text-gray-500'>📍 {hotelAddress}</h2>
          
          <div className='flex justify-between items-center mt-2'>
              <h2 className='text-sm font-bold text-gray-700'>💰 {price}</h2>
              <h2 className='text-sm font-bold text-yellow-500'>⭐ {rating}</h2>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default HotelCardItem;