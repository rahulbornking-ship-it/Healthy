import React, { useState } from 'react';
import axios from 'axios';
import MediSageUpload from '../components/medisage/MediSageUpload';
import MediSageResults from '../components/medisage/MediSageResults';
import HealthMateChatbot from '../components/HealthMateChatbot';

const MediSagePage = () => {
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async (file, type) => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    const formData = new FormData();
    let endpoint = '';
    let fieldName = '';

    switch (type) {
      case 'image':
        fieldName = 'image';
        endpoint = '/api/medisage/analyze-image';
        break;
      case 'report':
        fieldName = 'report';
        endpoint = '/api/medisage/analyze-report';
        break;
      case 'prescription':
        fieldName = 'prescription';
        endpoint = '/api/prescription/analyze';
        break;
      default:
        setError('Invalid analysis type selected.');
        setIsLoading(false);
        return;
    }

    formData.append(fieldName, file);

    const fullUrl = `${process.env.REACT_APP_API_URL || 'http://localhost:8001'}${endpoint}`;

    try {
      const response = await axios.post(fullUrl, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        withCredentials: true,
      });
      setAnalysisResult({ ...response.data, type });
    } catch (err) {
      // DEFINITIVE FIX: Capture and set the specific error message from the backend
      const errorMessage = err.response && err.response.data && err.response.data.message
        ? err.response.data.message
        : 'An unexpected network error occurred. Please try again.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <MediSageUpload onAnalyze={handleAnalyze} isLoading={isLoading} />
        {/* Pass both result and error to the results component */}
        <MediSageResults result={analysisResult} error={error} />
      </div>
      <HealthMateChatbot />
    </div>
  );
};

export default MediSagePage;