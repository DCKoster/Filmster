import React, { useState } from 'react';
import './PosterViewer.css';

function PosterViewer({ posterUrl, onBack }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
    setImageError(false);
  };

  const handleImageError = () => {
    setImageLoaded(false);
    setImageError(true);
  };

  return (
    <div className="poster-viewer-container">
      <div className="poster-stage">
        {!imageLoaded && !imageError && (
          <div className="loading-spinner" role="status">
            <div className="spinner" aria-hidden="true"></div>
            <p>Loading poster...</p>
          </div>
        )}

        {imageError && (
          <div className="filmster-error poster-error" role="alert">
            <p>Failed to load poster</p>
            <p className="error-detail">URL: {posterUrl}</p>
          </div>
        )}

        <div className={`poster-wrapper-fullscreen ${imageLoaded ? 'loaded' : ''}`}>
          <img
            src={posterUrl}
            alt="Movie Poster"
            className="poster-image-fullscreen"
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
        </div>
      </div>

      <div className="viewer-controls-bottom">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onBack}
        >
          Scan Another Card
        </button>
        <dk-home-lemur placement="inline" />
      </div>
    </div>
  );
}

export default PosterViewer;
