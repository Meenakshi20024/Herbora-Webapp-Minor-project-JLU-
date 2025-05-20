import React from 'react';
import './FlipCard.css'; // External CSS for cleaner separation

const FlipCard = () => {
  return (
    <div className="flip-card">
      <div className="flip-card-inner">
        <div className="flip-card-front">Front Side</div>
        <div className="flip-card-back">Back Side</div>
      </div>
    </div>
  );
};

export default FlipCard;
