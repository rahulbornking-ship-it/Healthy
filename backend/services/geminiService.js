const { GoogleGenerativeAI } = require("@google/generative-ai");

const API_KEY = process.env.GEMINI_API_KEY || process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. Please set the GEMINI_API_KEY environment variable.");
}

const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

const getHealthAdvice = async (diseaseName) => {
  if (!genAI) {
    throw new Error("Gemini API key is not configured.");
  }
  
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

  const prompt = `
    Provide short, friendly, medically safe lifestyle advice for managing ${diseaseName}.
    Include:
    - Recommended diet or foods
    - Helpful exercises or activities
    - Things to avoid (foods, habits, etc.)
    Keep it under 150 words and present it in a clear, easy-to-read format. 
    IMPORTANT: Do not provide any medical diagnosis, prescriptions, or tell the user to take specific medications. Start with a disclaimer that this is not a substitute for professional medical advice.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error fetching health advice from Gemini API:", error);
    throw new Error("Failed to generate health advice.");
  }
};

const analyzeMedicalText = async (medicalText) => {
  if (!genAI) {
    throw new Error("Gemini API key is not configured.");
  }
  
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

  const prompt = `
    Analyze the following extracted medical report text and provide:
    1. A concise, easy-to-understand **summary** of the findings.
    2. A list of 3-5 non-diagnostic **questions** a patient should ask their doctor based on this report.
    
    Format the output as a single, clean JSON object with no extra text or markdown:
    {
      "summary": "...",
      "questions": ["Question 1...", "Question 2...", ...]
    }
    
    Report Text to Analyze:
    ---
    ${medicalText}
    ---
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log("Raw response from Gemini:", text); // Added for debugging

    const jsonString = text.replace(/```json|```/g, '').trim();
    return JSON.parse(jsonString);
    
  } catch (error) {
    console.error("Error analyzing medical text with Gemini:", error);
    // Return a specific, structured error that the frontend can display
    return {
      summary: "The AI could not generate a summary. This can happen if the document is unreadable or does not contain medical text.",
      questions: []
    };
  }
};


module.exports = { getHealthAdvice, analyzeMedicalText };