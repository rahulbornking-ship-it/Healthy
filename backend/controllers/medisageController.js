const { performOcr } = require('../services/ocrService');
const geminiService = require('../services/geminiService');
const onnxService = require('../services/onnxService');
const fs = require('fs');
const path = require('path');

// --- Controller for Medical Report Analysis ---
const analyzeReportController = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No report file uploaded.' });
  }

  try {
    const ocrText = await performOcr(req.file.buffer);

    // DEFINITIVE FIX: Add strict validation for OCR output.
    if (!ocrText || ocrText.trim().length < 10) {
      console.error("OCR validation failed: Text is null, empty, or too short.");
      return res.status(400).json({ 
        message: 'Could not extract readable text from the document. Please upload a clearer image or a document with more text.' 
      });
    }

    const analysis = await geminiService.analyzeMedicalText(ocrText);
    
    // DEFINITIVE FIX: Check if the AI service returned a valid, non-error summary.
    if (!analysis || !analysis.summary || analysis.summary.includes("could not generate a summary")) {
        console.error("Gemini service failed to produce a valid analysis.");
        return res.status(500).json({ message: "The AI failed to analyze the document's content. It may be too complex or not a medical document." });
    }

    res.status(200).json({
      extractedText: ocrText,
      analysis: analysis,
    });

  } catch (error) {
    console.error('Error during report analysis pipeline:', error);
    res.status(500).json({ message: 'A critical internal server error occurred while analyzing the report.' });
  }
};

// --- Controller for Radiology Image Analysis ---
const analyzeImageController = async (req, res) => {
  const modelPath = path.join(__dirname, '..', 'models', 'model.onnx');

  if (!fs.existsSync(modelPath)) {
    console.error('ONNX model file not found at:', modelPath);
    return res.status(500).json({
      message: 'Radiology Analysis is currently unavailable. The required AI model file is missing on the server.'
    });
  }

  if (!req.file) {
    return res.status(400).json({ message: 'No image file uploaded.' });
  }

  try {
    const imagePath = req.file.path;
    const results = await onnxService.analyzeRadiologyImage(imagePath);
    res.status(200).json({ results });

  } catch (error) {
    console.error('Error during image analysis:', error);
    res.status(500).json({ message: 'An internal server error occurred during image analysis.' });
  }
};

module.exports = {
  analyzeReportController,
  analyzeImageController,
};