const { createWorker } = require('tesseract.js');

/**
 * Performs Optical Character Recognition (OCR) on an image buffer.
 * @param {Buffer} imageBuffer - The buffer of the image to process.
 * @returns {Promise<string>} - The extracted text.
 */
const performOcr = async (imageBuffer) => {
    console.log('Starting OCR process for an in-memory image buffer...');
    let worker;
    try {
        // Initialize the worker with the English language
        worker = await createWorker('eng');
        const { data: { text } } = await worker.recognize(imageBuffer);
        await worker.terminate();
        return text;
    } catch (error) {
        console.error('Error during OCR process:', error);
        if (worker) {
            // Ensure the worker is terminated even if an error occurs
            await worker.terminate();
        }
        throw new Error('OCR processing failed');
    }
};

module.exports = { performOcr };