import React, { useState } from 'react';
import './PackageDetails.css';
import { useParams, Link } from 'react-router-dom'; // ✅ Added Link import

const PackageDetails = () => {
  const { slug } = useParams();
  
  // ✅ State for Modal Visibility
  const [showModal, setShowModal] = useState(false);

  // Function to open modal
  const handleOpenModal = () => {
    setShowModal(true);
  };

  // Function to close modal
  const handleCloseModal = () => {
    setShowModal(false);            
  };

  // ✅ COMPLETE DATA FOR ALL PACKAGES
  const allPackages = {
    // --- International ---
    'highlights-of-thailand': {
      titleHeader: "Thailand Tour Packages",
      items: [
        { id: 1, title: "Majestic Thailand", duration: "5 Nights / 6 Days", route: "Bangkok (2N) → Pattaya (3N)", type: "Value", price: "31,800", originalPrice: "34,900", discount: "9% OFF", image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=2039&auto=format&fit=crop" },
        { id: 2, title: "Phuket & Krabi Special", duration: "6 Nights / 7 Days", route: "Phuket (3N) → Krabi (3N)", type: "Standard", price: "42,500", originalPrice: "48,000", discount: "12% OFF", image: "https://images.unsplash.com/photo-1589394815804-98e2338c23a9?q=80&w=2070&auto=format&fit=crop" },
        { id: 3, title: "Family Fun in Phuket", duration: "5 Nights / 6 Days", route: "Phuket (5N)", type: "Standard", price: "38,900", originalPrice: "45,000", discount: "14% OFF", image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=2000&auto=format&fit=crop" },
        { id: 4, title: "Thai Island Hopper", duration: "7 Nights / 8 Days", route: "Bangkok (2N) → Koh Samui (3N) → Phuket (2N)", type: "Premium", price: "55,000", originalPrice: "62,000", discount: "10% OFF", image: "https://images.unsplash.com/photo-1506665531195-3566af07e52e?q=80&w=2000&auto=format&fit=crop" }
      ]
    },
    'asian-dhamaka': {
      titleHeader: "Asian Dhamaka (Singapore & Malaysia)",
      items: [
        { id: 1, title: "Singapore Delights", duration: "4 Nights / 5 Days", route: "Singapore (4N)", type: "Premium", price: "58,900", originalPrice: "65,000", discount: "10% OFF", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1938&auto=format&fit=crop" },
        { id: 2, title: "Malaysia & Singapore Combo", duration: "6 Nights / 7 Days", route: "Kuala Lumpur (3N) → Singapore (3N)", type: "Luxury", price: "94,800", originalPrice: "1,05,000", discount: "15% OFF", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop" },
        { id: 3, title: "Simply Malaysia", duration: "4 Nights / 5 Days", route: "Kuala Lumpur (2N) → Genting Highlands (2N)", type: "Standard", price: "35,000", originalPrice: "40,000", discount: "12% OFF", image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=2000&auto=format&fit=crop" },
        { id: 4, title: "Singapore with Cruise", duration: "5 Nights / 6 Days", route: "Singapore (3N) → Genting Dream Cruise (2N)", type: "Luxury", price: "88,000", originalPrice: "95,000", discount: "7% OFF", image: "https://images.unsplash.com/photo-1548574505-5e239809ee19?q=80&w=2000&auto=format&fit=crop" }
      ]
    },
    'amazing-australia': {
      titleHeader: "Amazing Australia Packages",
      items: [
        { id: 1, title: "Sydney & Gold Coast", duration: "6 Nights / 7 Days", route: "Sydney (3N) → Gold Coast (3N)", type: "Premium", price: "1,49,700", originalPrice: "1,60,000", discount: "7% OFF", image: "https://images.unsplash.com/photo-1523482580672-01e6f063d84d?q=80&w=2070&auto=format&fit=crop" },
        { id: 2, title: "Grand Australia", duration: "9 Nights / 10 Days", route: "Melbourne (3N) → Cairns (3N) → Sydney (3N)", type: "Luxury", price: "2,10,000", originalPrice: "2,30,000", discount: "10% OFF", image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=2070&auto=format&fit=crop" },
        { id: 3, title: "Melbourne & Great Ocean Road", duration: "5 Nights / 6 Days", route: "Melbourne (5N)", type: "Standard", price: "1,20,000", originalPrice: "1,35,000", discount: "11% OFF", image: "https://images.unsplash.com/photo-1545044846-351ba102b6d5?q=80&w=2000&auto=format&fit=crop" },
        { id: 4, title: "Australian Fantasy", duration: "8 Nights / 9 Days", route: "Gold Coast (3N) → Cairns (2N) → Sydney (3N)", type: "Premium", price: "1,95,000", originalPrice: "2,15,000", discount: "9% OFF", image: "https://images.unsplash.com/photo-1529108190281-9a4f620bc2d8?q=80&w=2000&auto=format&fit=crop" }
      ]
    },
    'europe-for-all': {
      titleHeader: "Europe Tour Packages",
      items: [
        { id: 1, title: "Swiss & Paris Delight", duration: "6 Nights / 7 Days", route: "Paris (3N) → Zurich (3N)", type: "Standard", price: "1,88,500", originalPrice: "2,00,000", discount: "6% OFF", image: "https://images.unsplash.com/photo-1471623432079-b009d30b6729?q=80&w=2070&auto=format&fit=crop" },
        { id: 2, title: "Best of Italy", duration: "7 Nights / 8 Days", route: "Rome (2N) → Florence (2N) → Venice (3N)", type: "Premium", price: "2,05,000", originalPrice: "2,20,000", discount: "8% OFF", image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1883&auto=format&fit=crop" },
        { id: 3, title: "Highlights of Spain", duration: "6 Nights / 7 Days", route: "Madrid (2N) → Barcelona (4N)", type: "Premium", price: "1,75,000", originalPrice: "1,90,000", discount: "8% OFF", image: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?q=80&w=2000&auto=format&fit=crop" },
        { id: 4, title: "London & Scotland", duration: "8 Nights / 9 Days", route: "London (4N) → Edinburgh (4N)", type: "Luxury", price: "2,30,000", originalPrice: "2,50,000", discount: "8% OFF", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2000&auto=format&fit=crop" }
      ]
    },

    // --- India ---
    'heavenly-himachal': {
      titleHeader: "Himachal Tour Packages",
      items: [
        { id: 1, title: "Shimla & Manali Special", duration: "5 Nights / 6 Days", route: "Shimla (2N) → Manali (3N)", type: "Value", price: "30,900", originalPrice: "35,000", discount: "12% OFF", image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070&auto=format&fit=crop" },
        { id: 2, title: "Complete Himachal", duration: "8 Nights / 9 Days", route: "Shimla → Manali → Dharamshala → Dalhousie", type: "Standard", price: "45,000", originalPrice: "50,000", discount: "10% OFF", image: "https://images.unsplash.com/photo-1562649846-ab413ca01712?q=80&w=1974&auto=format&fit=crop" },
        { id: 3, title: "Manali Volvo Saver", duration: "4 Nights / 5 Days", route: "Manali (4N)", type: "Budget", price: "12,500", originalPrice: "15,000", discount: "16% OFF", image: "https://images.unsplash.com/photo-1593181629936-11c609958cc9?q=80&w=2000&auto=format&fit=crop" },
        { id: 4, title: "Dalhousie Retreat", duration: "3 Nights / 4 Days", route: "Dalhousie (2N) → Khajjiar (1N)", type: "Value", price: "18,000", originalPrice: "21,000", discount: "14% OFF", image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=2000&auto=format&fit=crop" }
      ]
    },
    'kerala-delight': {
      titleHeader: "Kerala Tour Packages",
      items: [
        { id: 1, title: "Munnar & Alleppey", duration: "4 Nights / 5 Days", route: "Munnar (2N) → Thekkady (1N) → Alleppey (1N)", type: "Standard", price: "32,000", originalPrice: "36,000", discount: "11% OFF", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1932&auto=format&fit=crop" },
        { id: 2, title: "Kerala Backwaters", duration: "5 Nights / 6 Days", route: "Cochin → Kumarakom → Alleppey Houseboat", type: "Premium", price: "42,000", originalPrice: "48,000", discount: "12% OFF", image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=2000&auto=format&fit=crop" },
        { id: 3, title: "Wayanad Nature Escape", duration: "3 Nights / 4 Days", route: "Wayanad (3N)", type: "Value", price: "15,500", originalPrice: "18,000", discount: "14% OFF", image: "https://images.unsplash.com/photo-1583395144880-e8f533a4d334?q=80&w=2000&auto=format&fit=crop" },
        { id: 4, title: "Best of Kerala", duration: "7 Nights / 8 Days", route: "Munnar → Thekkady → Kovalam → Trivandrum", type: "Luxury", price: "55,000", originalPrice: "65,000", discount: "15% OFF", image: "https://images.unsplash.com/photo-1598282367807-1601362e49c7?q=80&w=2000&auto=format&fit=crop" }
      ]
    },
    'andaman-fully-loaded': {
      titleHeader: "Andaman Tour Packages",
      items: [
        { id: 1, title: "Port Blair & Havelock", duration: "5 Nights / 6 Days", route: "Port Blair (3N) → Havelock (2N)", type: "Value", price: "39,000", originalPrice: "45,000", discount: "13% OFF", image: "https://images.unsplash.com/photo-1589330273594-fade1ee91647?q=80&w=2070&auto=format&fit=crop" },
        { id: 2, title: "Andaman Honeymoon", duration: "6 Nights / 7 Days", route: "Port Blair → Havelock → Neil Island", type: "Premium", price: "52,000", originalPrice: "60,000", discount: "13% OFF", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=2000&auto=format&fit=crop" },
        { id: 3, title: "Neil Island Special", duration: "4 Nights / 5 Days", route: "Port Blair (2N) → Neil Island (2N)", type: "Standard", price: "28,500", originalPrice: "32,000", discount: "10% OFF", image: "https://images.unsplash.com/photo-1572099684693-868d876359eb?q=80&w=2000&auto=format&fit=crop" }
      ]
    },
    'best-of-rajasthan': {
      titleHeader: "Rajasthan Tour Packages",
      items: [
        { id: 1, title: "Royal Rajasthan", duration: "6 Nights / 7 Days", route: "Jaipur (2N) → Jodhpur (2N) → Udaipur (2N)", type: "Luxury", price: "47,000", originalPrice: "55,000", discount: "15% OFF", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1927&auto=format&fit=crop" },
        { id: 2, title: "Golden Triangle", duration: "5 Nights / 6 Days", route: "Delhi (2N) → Agra (1N) → Jaipur (2N)", type: "Standard", price: "28,000", originalPrice: "32,000", discount: "12% OFF", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=2000&auto=format&fit=crop" },
        { id: 3, title: "Desert Safari Jaisalmer", duration: "3 Nights / 4 Days", route: "Jodhpur (1N) → Jaisalmer (2N)", type: "Value", price: "18,500", originalPrice: "22,000", discount: "16% OFF", image: "https://images.unsplash.com/photo-1555952494-efd681c7e3f9?q=80&w=2000&auto=format&fit=crop" },
        { id: 4, title: "Udaipur Lake City", duration: "3 Nights / 4 Days", route: "Udaipur (3N)", type: "Premium", price: "22,000", originalPrice: "25,000", discount: "12% OFF", image: "https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?q=80&w=2000&auto=format&fit=crop" }
      ]
    },

    // --- Honeymoon ---
    'romantic-bali-getaway': {
      titleHeader: "Bali Honeymoon Packages",
      items: [
        { id: 1, title: "Bali Romance", duration: "5 Nights / 6 Days", route: "Kuta (3N) → Ubud (2N)", type: "Premium", price: "1,20,000", originalPrice: "1,35,000", discount: "11% OFF", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1938&auto=format&fit=crop" },
        { id: 2, title: "Private Pool Villa Special", duration: "4 Nights / 5 Days", route: "Seminyak (4N)", type: "Luxury", price: "1,50,000", originalPrice: "1,80,000", discount: "16% OFF", image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=2000&auto=format&fit=crop" },
        { id: 3, title: "Bali & Nusa Penida", duration: "6 Nights / 7 Days", route: "Kuta → Nusa Penida → Ubud", type: "Standard", price: "95,000", originalPrice: "1,10,000", discount: "13% OFF", image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2000&auto=format&fit=crop" }
      ]
    },
    'luxury-maldives-escape': {
      titleHeader: "Maldives Honeymoon Packages",
      items: [
        { id: 1, title: "Water Villa Special", duration: "4 Nights / 5 Days", route: "Maldives Private Island (4N)", type: "Luxury", price: "2,50,000", originalPrice: "2,80,000", discount: "10% OFF", image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=2065&auto=format&fit=crop" },
        { id: 2, title: "Beach Villa Getaway", duration: "3 Nights / 4 Days", route: "Maldives Beach Resort (3N)", type: "Premium", price: "1,20,000", originalPrice: "1,40,000", discount: "14% OFF", image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=2000&auto=format&fit=crop" },
        { id: 3, title: "All Inclusive Couple", duration: "5 Nights / 6 Days", route: "Luxury Resort (All Meals + Drinks)", type: "Luxury", price: "3,10,000", originalPrice: "3,50,000", discount: "11% OFF", image: "https://images.unsplash.com/photo-1544986581-efac024faf62?q=80&w=2000&auto=format&fit=crop" }
      ]
    },
    'stunning-paris-romance': {
      titleHeader: "Paris Honeymoon Packages",
      items: [
        { id: 1, title: "Parisian Love", duration: "5 Nights / 6 Days", route: "Paris City Center (5N)", type: "Luxury", price: "1,80,000", originalPrice: "2,00,000", discount: "10% OFF", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop" },
        { id: 2, title: "Paris & Disneyland", duration: "6 Nights / 7 Days", route: "Paris (3N) → Disney Resort (3N)", type: "Premium", price: "2,10,000", originalPrice: "2,30,000", discount: "8% OFF", image: "https://images.unsplash.com/photo-1549271649-7c152a51469e?q=80&w=2000&auto=format&fit=crop" },
        { id: 3, title: "Paris & Nice", duration: "7 Nights / 8 Days", route: "Paris (4N) → Nice (3N)", type: "Luxury", price: "2,45,000", originalPrice: "2,70,000", discount: "9% OFF", image: "https://images.unsplash.com/photo-1504198266287-1659872e6590?q=80&w=2000&auto=format&fit=crop" }
      ]
    },
    'santorini-dream': {
      titleHeader: "Greece Honeymoon Packages",
      items: [
        { id: 1, title: "Santorini Sunset", duration: "5 Nights / 6 Days", route: "Athens (2N) → Santorini (3N)", type: "Premium", price: "2,20,000", originalPrice: "2,40,000", discount: "8% OFF", image: "https://images.unsplash.com/photo-1613395877344-13d4c79e4284?q=80&w=2070&auto=format&fit=crop" },
        { id: 2, title: "Greek Island Hopping", duration: "8 Nights / 9 Days", route: "Athens → Mykonos → Santorini", type: "Luxury", price: "2,85,000", originalPrice: "3,10,000", discount: "8% OFF", image: "https://images.unsplash.com/photo-1560703650-ef3e0f254ae0?q=80&w=2000&auto=format&fit=crop" },
        { id: 3, title: "Athens History Tour", duration: "4 Nights / 5 Days", route: "Athens City Center (4N)", type: "Standard", price: "1,10,000", originalPrice: "1,25,000", discount: "12% OFF", image: "https://images.unsplash.com/photo-1555993539-1732b625d22e?q=80&w=2000&auto=format&fit=crop" }
      ]
    },

    // --- Specials ---
    'international-tour-packages': {
      titleHeader: "All International Packages",
      items: [
        { id: 1, title: "Dubai Extravaganza", duration: "5 Nights / 6 Days", route: "Dubai (5N)", type: "Standard", price: "37,206", originalPrice: "42,000", discount: "12% OFF", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop" },
        { id: 2, title: "Vietnam Explorer", duration: "6 Nights / 7 Days", route: "Hanoi (2N) → Halong Bay (1N) → Da Nang (3N)", type: "Value", price: "45,000", originalPrice: "52,000", discount: "13% OFF", image: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=2000&auto=format&fit=crop" },
        { id: 3, title: "Highlights of Turkey", duration: "7 Nights / 8 Days", route: "Istanbul → Cappadocia → Antalya", type: "Premium", price: "85,000", originalPrice: "95,000", discount: "10% OFF", image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=2000&auto=format&fit=crop" },
        { id: 4, title: "Sri Lanka Escape", duration: "5 Nights / 6 Days", route: "Colombo → Kandy → Bentota", type: "Value", price: "28,000", originalPrice: "35,000", discount: "20% OFF", image: "https://images.unsplash.com/photo-1588258219511-64eb629cb833?q=80&w=2000&auto=format&fit=crop" }
      ]
    },
    'domestic-tour-packages': {
      titleHeader: "All Domestic Packages",
      items: [
        { id: 1, title: "Goa Beach Party", duration: "4 Nights / 5 Days", route: "North Goa (2N) → South Goa (2N)", type: "Value", price: "42,000", originalPrice: "48,000", discount: "15% OFF", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=2071&auto=format&fit=crop" },
        { id: 2, title: "Kashmir Paradise", duration: "5 Nights / 6 Days", route: "Srinagar (2N) → Gulmarg (1N) → Pahalgam (2N)", type: "Premium", price: "35,000", originalPrice: "40,000", discount: "12% OFF", image: "https://images.unsplash.com/photo-1595846519845-68e298c2edd8?q=80&w=2000&auto=format&fit=crop" },
        { id: 3, title: "Sikkim Delight", duration: "5 Nights / 6 Days", route: "Gangtok (3N) → Darjeeling (2N)", type: "Standard", price: "28,000", originalPrice: "32,000", discount: "12% OFF", image: "https://images.unsplash.com/photo-1589041120968-456b49e62b1a?q=80&w=2000&auto=format&fit=crop" },
        { id: 4, title: "Coorg Weekend", duration: "3 Nights / 4 Days", route: "Coorg (3N)", type: "Budget", price: "12,000", originalPrice: "15,000", discount: "20% OFF", image: "https://images.unsplash.com/photo-1590442371906-6962f924724d?q=80&w=2000&auto=format&fit=crop" }
      ]
    },
    'char-dham': {
      titleHeader: "Char Dham Yatra",
      items: [
        { id: 1, title: "Complete Char Dham", duration: "11 Nights / 12 Days", route: "Yamunotri → Gangotri → Kedarnath → Badrinath", type: "Spiritual", price: "1,48,500", originalPrice: "1,60,000", discount: "7% OFF", image: "https://images.unsplash.com/photo-1566438480900-0609be27a4be?q=80&w=1988&auto=format&fit=crop" },
        { id: 2, title: "Do Dham Yatra", duration: "6 Nights / 7 Days", route: "Kedarnath → Badrinath", type: "Spiritual", price: "45,000", originalPrice: "50,000", discount: "10% OFF", image: "https://images.unsplash.com/photo-1598887142487-3c854d55d282?q=80&w=2000&auto=format&fit=crop" },
        { id: 3, title: "Kedarnath Heli Service", duration: "3 Nights / 4 Days", route: "Dehradun → Kedarnath", type: "Premium", price: "85,000", originalPrice: "90,000", discount: "5% OFF", image: "https://images.unsplash.com/photo-1619853966567-961012586558?q=80&w=2000&auto=format&fit=crop" }
      ]
    },
    'japan-cherry-blossom': {
      titleHeader: "Japan Tour Packages",
      items: [
        { id: 1, title: "Sakura Special", duration: "7 Nights / 8 Days", route: "Tokyo (3N) → Kyoto (2N) → Osaka (2N)", type: "Premium", price: "2,84,500", originalPrice: "3,00,000", discount: "5% OFF", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop" },
        { id: 2, title: "Japan Express", duration: "5 Nights / 6 Days", route: "Tokyo (3N) → Osaka (2N)", type: "Standard", price: "1,95,000", originalPrice: "2,15,000", discount: "9% OFF", image: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?q=80&w=2000&auto=format&fit=crop" },
        { id: 3, title: "Cultural Japan", duration: "9 Nights / 10 Days", route: "Tokyo → Hakone → Kyoto → Hiroshima", type: "Luxury", price: "3,50,000", originalPrice: "3,80,000", discount: "7% OFF", image: "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?q=80&w=2000&auto=format&fit=crop" }
      ]
    }
  };

  const currentData = allPackages[slug];

  if (!currentData) {
    return (
        <div className="details-container" style={{textAlign: 'center', marginTop: '50px'}}>
            <h1>Package Coming Soon!</h1>
            <p>We are currently updating itineraries for: <strong>{slug.replace(/-/g, ' ')}</strong></p>
            <p>Please try "Highlights of Thailand" or "Asian Dhamaka"</p>
        </div>
    );
  }

  return (
    <div className="details-container">
      {/* Header Section */}
      <div className="details-header">
        {/* <p className="breadcrumbs">Home &gt; Holidays &gt; {currentData.titleHeader}</p> */}
        <h1>{currentData.titleHeader} <span className="save-text">- Save Big!</span> <span className="pkg-count">| {currentData.items.length} Packages</span></h1>
      </div>

      {/* Package List */}
      <div className="package-list">
        {currentData.items.map((pkg) => (
          <div key={pkg.id} className="package-card-horizontal">
            
            {/* Left: Image */}
            <div className="pkg-image">
              <img src={pkg.image} alt={pkg.title} />
              <div className="compare-checkbox">
                <input type="checkbox" /> Compare
              </div>
            </div>

            {/* Middle: Info */}
            <div className="pkg-info">
              <div className="pkg-header-row">
                <h2>{pkg.title}</h2>
                <span className="pkg-duration">{pkg.duration}</span>
              </div>
              
              <div className="pkg-route">
                {pkg.route}
              </div>

              <div className="pkg-features">
                <span className="label">Customized Holidays</span>
                <span className="tour-type">Tour Type: <strong>{pkg.type}</strong></span>
              </div>

              <div className="pkg-icons">
                <div className="icon-item">✈️ <br/><span>Flights</span></div>
                <div className="icon-item">🏨 <br/><span>Hotels</span></div>
                <div className="icon-item">📷 <br/><span>Sightseeing</span></div>
                <div className="icon-item">🍽️ <br/><span>Meals</span></div>
              </div>
            </div>

            {/* Right: Price & Action */}
            <div className="pkg-price-section">
              <div className="old-price">₹ {pkg.originalPrice}</div>
              <div className="current-price">
                ₹ {pkg.price} <span className="discount-badge">{pkg.discount}</span>
              </div>
              <p className="per-person">Starting price per adult</p>
              
              <div className="pkg-buttons">
                {/* ✅ Button opens the Modal */}
                {/* <button className="btn-outline-blue" onClick={handleOpenModal}>Want us to call you?</button> */}
                
                {/* ✅ Link navigates to Booking Page & passes data */}
                <Link to={`/book/${pkg.id}`} state={pkg} style={{ textDecoration: 'none' }}>
                    <button className="btn-solid-blue">VIEW DETAILS</button>
                </Link>
              </div>
              
              <div className="loyalty-box">
                 <span className="edge-logo">EDGE</span> Earn Loyalty Points ⓘ
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* ✅ MODAL POPUP */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={handleCloseModal}>&times;</button>
            <h3 className="modal-title">Get an Instant Call Back From Our Holiday Expert</h3>
            
            <div className="input-group">
              <div className="country-code">+91</div>
              <input type="text" placeholder="Mobile*" className="mobile-input" />
            </div>

            <label className="privacy-check">
              <input type="checkbox" defaultChecked />
              <span>I accept the Privacy Policy and authorize Thomas Cook and Group of Companies to contact me with details.</span>
            </label>

            <button className="submit-btn">SUBMIT</button>
          </div>
        </div>
      )}

    </div>
  );
};

export default PackageDetails;