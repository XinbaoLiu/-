
import { GoogleGenAI, Type } from "@google/genai";
import { TripFormData, Itinerary, RouteSuggestion, Language } from "../types";

const apiKey = process.env.API_KEY;

const ai = new GoogleGenAI({ apiKey: apiKey || 'DUMMY_KEY' }); 

export const generateRouteSuggestions = async (formData: TripFormData, language: Language): Promise<RouteSuggestion[]> => {
    if (!apiKey) throw new Error("API Key is missing");

    const langInstruction = language === 'zh' ? 'Output must be in Simplified Chinese.' : 'Output must be in English.';

    const prompt = `
        Suggest 3 distinct travel route options for a ${formData.days}-day trip to ${formData.destination}.
        Context: Budget: ${formData.budget}, Companions: ${formData.companion}, Interests: ${formData.interests.join(", ")}.

        Create 3 different "vibes" or focuses for the trip (e.g., one focused on the main hits, one on hidden gems/culture, one on food/relaxing).
        
        IMPORTANT: ${langInstruction}
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            id: { type: Type.STRING },
                            title: { type: Type.STRING, description: "A catchy title for this route option" },
                            description: { type: Type.STRING, description: "2 sentences summarizing why this route is special" },
                            highlights: { 
                                type: Type.ARRAY, 
                                items: { type: Type.STRING },
                                description: "Top 3-4 specific places or experiences in this route" 
                            },
                            estimatedCost: { type: Type.STRING, description: "Estimated cost range per person excluding flights, e.g. '$800 - $1,200'" },
                            matchLabel: { type: Type.STRING, description: "A short label, e.g. 'Best for First Timers' or 'Foodie Heaven'" }
                        },
                        required: ["id", "title", "description", "highlights", "estimatedCost", "matchLabel"]
                    }
                }
            }
        });

        if (response.text) {
            return JSON.parse(response.text) as RouteSuggestion[];
        } else {
            throw new Error("No routes generated");
        }
    } catch (error) {
        console.error("Gemini Route Error:", error);
        throw error;
    }
};

export const generateItinerary = async (formData: TripFormData, selectedRoute: RouteSuggestion, language: Language): Promise<Itinerary> => {
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const langInstruction = language === 'zh' ? 'Output must be in Simplified Chinese.' : 'Output must be in English.';

  const prompt = `
    Plan a detailed ${formData.days}-day travel itinerary for ${formData.destination} based on the following chosen route style:
    
    Route Style: "${selectedRoute.title}" - ${selectedRoute.description}
    
    Travel Context:
    - Budget: ${formData.budget}
    - Companions: ${formData.companion}
    - Interests: ${formData.interests.join(", ")}
    
    Requirements:
    - Provide a creative trip title.
    - Write a short, inspiring summary of the destination.
    - List 3-5 items specifically important to pack for this trip/season.
    - List 3-5 specific local foods or dishes they must try.
    - Break down the trip day by day.
    - For each activity, provide a time (e.g., "09:00 AM" or "Morning"), a concise title, a description (2-3 sentences), and the specific place name.
    - Ensure the flow of the day is logical geographically.
    
    IMPORTANT: ${langInstruction}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tripTitle: { type: Type.STRING },
            destinationSummary: { type: Type.STRING },
            packingTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            localFoodToTry: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  dayNumber: { type: Type.NUMBER },
                  theme: { type: Type.STRING, description: "A short theme for the day, e.g., 'Historical Wonders'" },
                  activities: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        time: { type: Type.STRING },
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                        placeName: { type: Type.STRING },
                        locationHint: { type: Type.STRING, description: "General area, e.g. 'City Center'" }
                      },
                      required: ["time", "title", "description", "placeName", "locationHint"]
                    }
                  }
                },
                required: ["dayNumber", "theme", "activities"]
              }
            }
          },
          required: ["tripTitle", "destinationSummary", "packingTips", "localFoodToTry", "days"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as Itinerary;
    } else {
      throw new Error("No content generated");
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
