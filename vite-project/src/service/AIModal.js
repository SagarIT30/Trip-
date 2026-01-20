import { GoogleGenerativeAI } from "@google/generative-ai";

// ✅ Load API key safely
const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY
);

// ✅ Stable + fast model
// ✅ Change strictly to "gemini-pro"
// AIModal.js

const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
});
/**
 * Generate trip plan using Gemini AI
 * @param {string} prompt
 * @returns {Object} Parsed JSON response
 */
export const generateTrip = async (prompt) => {
  try {
    const finalPrompt = `
You are a travel planning API.

Return ONLY valid JSON.
No markdown.
No backticks.
No explanations.

Required JSON structure:
{
  "tripData": {
    "destination": "",
    "duration": "",
    "travelers": "",
    "budget": "",
    "hotels": [
      {
        "hotelName": "",
        "address": "",
        "price": "",
        "imageUrl": "",
        "geoCoordinates": {
          "lat": 0,
          "lng": 0
        },
        "rating": 0,
        "description": ""
      }
    ],
    "itinerary": [
      {
        "day": 1,
        "bestTimeToVisit": "",
        "places": [
          {
            "placeName": "",
            "details": "",
            "imageUrl": "",
            "geoCoordinates": {
              "lat": 0,
              "lng": 0
            },
            "ticketPrice": "",
            "travelTime": ""
          }
        ]
      }
    ]
  }
}

User Request:
${prompt}
`;

    const result = await model.generateContent(finalPrompt);
    const responseText = result.response.text();

    // ✅ Convert string to JSON safely
    return JSON.parse(responseText);

  } catch (error) {
    console.error("Gemini AI Error:", error);
    throw new Error("Failed to generate trip data");
  }
};
