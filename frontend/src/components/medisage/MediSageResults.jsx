import React from 'react';
import { FiCheckCircle, FiHelpCircle, FiFileText, FiAlertTriangle, FiXCircle } from 'react-icons/fi';

const MediSageResults = ({ result, error }) => {
  // DEFINITIVE FIX: Prioritize rendering the error message if it exists.
  if (error) {
    return (
      <div className="mt-8 w-full max-w-4xl mx-auto bg-red-50 p-6 rounded-xl shadow-lg border border-red-200 animate-fade-in">
        <div className="flex items-center mb-3">
          <FiXCircle className="h-6 w-6 text-red-500 mr-3" />
          <h3 className="text-xl font-semibold text-red-700">Analysis Failed</h3>
        </div>
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  if (!result) {
    return null;
  }

  const { analysis, extractedText, results, type } = result;

  if (type === 'image' && results) {
    return (
      <div className="mt-8 w-full max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-200 animate-fade-in">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Radiology Analysis Results</h2>
        <div className="text-center">
          <div className="flex items-center justify-center mb-3">
            <FiCheckCircle className="h-8 w-8 text-green-500 mr-3" />
            <h3 className="text-2xl font-semibold text-gray-700">{results.prediction}</h3>
          </div>
          <p className="text-lg text-gray-600">
            Confidence: <span className="font-bold">{(results.confidence * 100).toFixed(2)}%</span>
          </p>
        </div>
      </div>
    );
  }
  
  const hasAnalysis = analysis && analysis.summary && analysis.summary.length > 0;
  const hasText = extractedText && extractedText.trim() !== '';

  return (
    <div className="mt-8 w-full max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-200 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Analysis Results</h2>

      {hasAnalysis ? (
        <>
          <div className="mb-6">
            <div className="flex items-center mb-3">
              <FiCheckCircle className="h-6 w-6 text-green-500 mr-3" />
              <h3 className="text-xl font-semibold text-gray-700">AI-Powered Summary</h3>
            </div>
            <p className="text-gray-600 bg-gray-50 p-4 rounded-lg border border-gray-200">
              {analysis.summary}
            </p>
          </div>

          {analysis.questions && analysis.questions.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center mb-3">
                <FiHelpCircle className="h-6 w-6 text-blue-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-700">Suggested Questions for Your Doctor</h3>
              </div>
              <ul className="list-disc list-inside space-y-2 bg-gray-50 p-4 rounded-lg border border-gray-200">
                {analysis.questions.map((q, index) => (
                  <li key={index} className="text-gray-600">{q}</li>
                ))}
              </ul>
            </div>
          )}
        </>
      ) : (
        <div className="text-center text-gray-500 bg-gray-50 p-4 rounded-lg border">
          <FiAlertTriangle className="mx-auto h-8 w-8 text-yellow-500 mb-2" />
          No AI summary was generated for this report.
        </div>
      )}

      {hasText && (
        <div>
          <div className="flex items-center mb-3">
            <FiFileText className="h-6 w-6 text-gray-500 mr-3" />
            <h3 className="text-xl font-semibold text-gray-700">Extracted Text</h3>
          </div>
          <pre className="whitespace-pre-wrap bg-gray-900 text-white text-sm p-4 rounded-lg border border-gray-700 font-mono">
            {extractedText}
          </pre>
        </div>
      )}
    </div>
  );
};

export default MediSageResults;