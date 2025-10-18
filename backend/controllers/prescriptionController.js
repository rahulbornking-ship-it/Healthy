const { performOcr } = require('../services/ocrService');
const geminiService = require('../services/geminiService');

const analyzePrescriptionController = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No prescription file uploaded.' });
    }

    try {
        // 1. Perform OCR on the uploaded image buffer
        const ocrText = await performOcr(req.file.buffer);

        if (!ocrText || ocrText.trim() === '') {
            return res.status(500).json({ message: 'Could not extract text from the prescription. The image might be unclear.' });
        }

        // 2. Get the structured analysis from the Gemini service using the correct function name
        const analysis = await geminiService.analyzeMedicalText(ocrText);

        res.status(200).json({
            extractedText: ocrText,
            analysis: analysis,
        });

    } catch (error) {
        console.error('Error analyzing prescription:', error);
        res.status(500).json({ message: 'An error occurred during prescription analysis.' });
    }
};

module.exports = { analyzePrescriptionController };