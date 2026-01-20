import React from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import './TripResults.css';

const TripResults = () => {
  const { destination } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  const searchData = location.state || { days: '5', budget: 'Moderate' };

  // --- 1. SPELLING FIXER (Auto-Correct Logic) ---
  const formatCityName = (name) => {
    if (!name) return "Destination";
    const lower = name.toLowerCase().trim();

    // Agar spelling galat hai, toh yahan theek karein
    const corrections = {
      'londan': 'London',
      'london': 'London',
      'dubai': 'Dubai',
      'thailand': 'Thailand',
      'kerela': 'Kerala',
      'kerala': 'Kerala',
      'goa': 'Goa',
      'mumbai': 'Mumbai',
      'paris': 'Paris'
    };

    // Agar list mein hai toh wahi use kare, nahi toh first letter capital karke dikhaye
    return corrections[lower] || (name.charAt(0).toUpperCase() + name.slice(1));
  };

  const cityName = formatCityName(destination);

  // --- 2. SMART IMAGE LOADER ---
  const getImages = (city) => {
    if (!city) return [];
    const key = city.toLowerCase().trim();
    
    const imageMap = {
      paris: [
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80", 
        "https://images.unsplash.com/photo-1499856871940-a09627c6d7db?w=800&q=80", 
        "https://images.unsplash.com/photo-1509439581779-6298f75bf6e5?w=800&q=80"
      ],
      london: [ 
        "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80", 
        "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?w=800&q=80", 
        "https://images.unsplash.com/photo-1526129318478-62ed807ebdf9?w=800&q=80"
      ],
      londan: [ // Fallback for typo key
        "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80", 
        "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?w=800&q=80", 
        "https://images.unsplash.com/photo-1526129318478-62ed807ebdf9?w=800&q=80"
      ],
      kerala: [ 
        "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80", 
        "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800&q=80", 
        "https://images.unsplash.com/photo-1588645063878-3a951b755648?w=800&q=80"  
      ],
      kerela: [ // Fallback for typo key
        "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80", 
        "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800&q=80", 
        "https://images.unsplash.com/photo-1588645063878-3a951b755648?w=800&q=80"  
      ],
      goa: [
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
        "https://images.unsplash.com/photo-1544237798-251f284b3917?w=800&q=80",
        "https://images.unsplash.com/photo-1596766467027-32130e9227c3?w=800&q=80"
      ]
    };

    // Default Images (Agar city list mein nahi hai)
    const defaults = [
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80"
    ];

    return imageMap[key] || defaults;
  };

  const cityImages = getImages(destination);

  // --- 3. PACKAGE LIST (With Image Looping Logic) ---
  const packages = [
    {
      id: 1,
      title: `Grand ${cityName} Escape`,
      route: `${cityName} (3N) → Scenic Valley (2N)`,
      duration: `${searchData.days} Nights / ${parseInt(searchData.days) + 1} Days`,
      originalPrice: 160000,
      price: 149700,
      discount: "7% OFF",
      type: "Premium",
      // ✅ Logic: Agar 3 images hain, aur ye 1st package hai -> Image 1
      img: cityImages[0 % cityImages.length] 
    },
    {
      id: 2,
      title: `${cityName} Adventure Trip`,
      route: `${cityName} (2N) → Mountains (3N)`,
      duration: "5 Nights / 6 Days",
      originalPrice: 135000,
      price: 120000,
      discount: "11% OFF",
      type: "Standard",
      // ✅ Logic: Agar 3 images hain, aur ye 2nd package hai -> Image 2
      img: cityImages[1 % cityImages.length]
    },
    {
      id: 3,
      title: `Luxury ${cityName} Fantasy`,
      route: `${cityName} (4N) → Resort Stay (2N)`,
      duration: "6 Nights / 7 Days",
      originalPrice: 230000,
      price: 210000,
      discount: "10% OFF",
      type: "Luxury",
      // ✅ Logic: Agar 3 images hain, aur ye 3rd package hai -> Image 3
      img: cityImages[2 % cityImages.length]
    },
    {
      id: 4,
      title: `Best of ${cityName} Tour`,
      route: `${cityName} City (5N) → Airport (1N)`,
      duration: "4 Nights / 5 Days",
      originalPrice: 95000,
      price: 85000,
      discount: "15% OFF",
      type: "Budget",
      // ✅ Logic: Agar 3 images hain, aur ye 4th package hai -> Wapis Image 1 use karega (Break nahi hoga)
      img: cityImages[3 % cityImages.length] 
    }
  ];

  return (
    <div className="results-container">
      <div className="results-header">
        <h1>Amazing {cityName} Packages - Save Big!</h1>
        <span className="pkg-count">| {packages.length} Packages Found</span>
      </div>

      <div className="results-list">
        {packages.map((pkg) => (
          <div key={pkg.id} className="result-card">
            
            {/* Left: Image */}
            <div className="card-image">
              <img src={pkg.img} alt={pkg.title} />
              <div className="compare-checkbox">
                 <input type="checkbox" /> Compare
              </div>
            </div>

            {/* Middle: Info */}
            <div className="card-info">
              <div>
                <h2>{pkg.title}</h2>
                <p className="route">{pkg.route}</p>
              </div>
              
              <div>
                <p className="custom-tag">Customized Holidays</p>
                <div className="icons-row">
                    <div className="icon-item">✈️ Flights</div>
                    <div className="icon-item">🏨 Hotels</div>
                    <div className="icon-item">🍽️ Meals</div>
                    <div className="icon-item">🚕 Transfers</div>
                </div>
              </div>
            </div>

            {/* Right: Price */}
            <div className="card-price">
              <p className="duration">{pkg.duration}</p>
              
              <div className="price-box">
                <span className="original-price">₹ {pkg.originalPrice.toLocaleString()}</span>
                <div className="final-price-row">
                    <span className="final-price">₹ {pkg.price.toLocaleString()}</span>
                    <span className="discount-tag">{pkg.discount}</span>
                </div>
                <p className="per-person">Starting price per adult</p>
              </div>

              <div className="action-buttons">
                <button 
                    className="view-btn"
                    onClick={() => navigate(`/read-more/${pkg.id}`, { state: { pkg } })}
                >
                    VIEW DETAILS
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default TripResults;