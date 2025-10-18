const express = require('express');
const multer = require('multer');
const { analyzePrescriptionController } = require('../controllers/prescriptionController');

const router = express.Router();

// Configure multer to use memory storage for processing files as buffers
const memoryStorage = multer.memoryStorage();
const upload = multer({ storage: memoryStorage });

/**
 * @route   POST /api/prescription/analyze
 * @desc    Upload a prescription image for OCR and AI analysis
 * @access  Private
 */
router.post('/analyze', upload.single('prescription'), analyzePrescriptionController);

module.exports = router;