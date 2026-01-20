// src/services/imageService.js

// Function to get image URL for a place using Google Places API
export async function getPlaceImage(placeName) {
  const apiKey = import.meta.env.VITE_GOOGLE_GEMINI_API_KEY; // Assuming same key if Places API is enabled

  if (!apiKey) {
    console.warn("API Key not found, using placeholder image");
    return `https://via.placeholder.com/300x200?text=${encodeURIComponent(placeName)}`;
  }

  try {
    // First, search for the place to get place_id
    const searchUrl = `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${encodeURIComponent(placeName)}&inputtype=textquery&fields=place_id&key=${apiKey}`;
    const searchResponse = await fetch(searchUrl);
    const searchData = await searchResponse.json();

    if (!searchData.candidates || searchData.candidates.length === 0) {
      throw new Error("Place not found");
    }

    const placeId = searchData.candidates[0].place_id;

    // Then, get place details including photos
    const detailsUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=photos&key=${apiKey}`;
    const detailsResponse = await fetch(detailsUrl);
    const detailsData = await detailsResponse.json();

    if (detailsData.result && detailsData.result.photos && detailsData.result.photos.length > 0) {
      const photoReference = detailsData.result.photos[0].photo_reference;
      const photoUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${photoReference}&key=${apiKey}`;
      return photoUrl;
    } else {
      throw new Error("No photos found");
    }
  } catch (error) {
    console.warn("Failed to get image from Google Places, using placeholder:", error);
    return `https://via.placeholder.com/300x200?text=${encodeURIComponent(placeName)}`;
  }
}