import React, { useState } from 'react';
import axios from 'axios';

const RecommendationForm = ({ token }) => {
  const [file, setFile] = useState(null);
  const [recommendation, setRecommendation] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setRecommendation('');

    if (!token) {
      setError('⚠️ Please log in to get recommendations');
      setIsLoading(false);
      return;
    }

    if (!file) {
      setError('📄 Please select a PDF file');
      setIsLoading(false);
      return;
    }

    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setError('❌ Only PDF files are accepted');
      setIsLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post(
        'http://localhost:5000/api/recommendation',
        formData,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      if (response.data.recommendation) {
        if (Array.isArray(response.data.recommendation)) {
          setRecommendation(response.data.recommendation.join(', '));
        } else {
          setRecommendation(response.data.recommendation);
        }
      } else {
        setError('❗No recommendation found');
      }
    } catch (err) {
      if (err.response) {
        setError(err.response.data.error || 'Failed to get recommendation');
      } else if (err.request) {
        setError('No response from server. Please try again.');
      } else {
        setError('Error: ' + err.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="d-flex justify-content-center align-items-center" 
      style={{ minHeight: '35vh', background: 'linear-gradient(135deg, #e0f7fa, #c8e6c9)' }}
    >
      <div className="card shadow-lg border-0 rounded-4 p-4" style={{ width: '450px', backgroundColor: '#ffffffcc', backdropFilter: 'blur(8px)' }}>
        <div className="card-body">
          <h2 className="text-center mb-4 fw-bold text-success">
            🌾 Fertilizer Recommendation
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="pdfUpload" className="form-label fw-semibold">
                Upload Soil Test Report (PDF)
              </label>
              <input
                type="file"
                id="pdfUpload"
                className="form-control border-success shadow-sm"
                accept=".pdf"
                onChange={handleFileChange}
                required
              />
              <div className="form-text text-muted mt-1">
                PDF should contain Nitrogen, Phosphorous, Potassium levels, etc.
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-success w-100 shadow-sm fw-semibold"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Processing...
                </>
              ) : (
                '🌱 Get Recommendation'
              )}
            </button>
          </form>

          {error && (
            <div className="alert alert-danger mt-3 text-center fw-semibold rounded-3 shadow-sm">
              {error}
            </div>
          )}

          {recommendation && (
            <div className="mt-4 p-3 bg-light border-start border-4 border-success rounded-3 shadow-sm">
              <h5 className="fw-bold text-success mb-2">
                🌿 Recommended Fertilizer:
              </h5>
              <p className="lead mb-0 text-dark">{recommendation}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecommendationForm;
