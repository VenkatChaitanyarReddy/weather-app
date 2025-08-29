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
            setError('Please log in to get recommendations');
            setIsLoading(false);
            return;
        }

        if (!file) {
            setError('Please select a PDF file');
            setIsLoading(false);
            return;
        }

        if (!file.name.toLowerCase().endsWith('.pdf')) {
            setError('Only PDF files are accepted');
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
                setError('No recommendation found');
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
        <div className="container mt-5">
            <div className="card shadow">
                <div className="card-body">
                    <h2 className="card-title text-center mb-4">Fertilizer Recommendation</h2>
                    
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="pdfUpload" className="form-label">
                                Upload Soil Test Report (PDF)
                            </label>
                            <input
                                type="file"
                                id="pdfUpload"
                                className="form-control"
                                accept=".pdf"
                                onChange={handleFileChange}
                                required
                            />
                            <div className="form-text">
                                PDF should contain nitrogen, phosphorous, potassium levels, etc.
                            </div>
                        </div>
                        
                        <button 
                            type="submit" 
                            className="btn btn-primary w-100"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                    Processing...
                                </>
                            ) : 'Get Recommendation'}
                        </button>
                    </form>

                    {error && (
                        <div className="alert alert-danger mt-3">
                            {error}
                        </div>
                    )}

                    {recommendation && (
                        <div className="mt-4 p-3 bg-light rounded">
                            <h4>Recommended Fertilizer:</h4>
                            <p className="lead">{recommendation}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RecommendationForm;