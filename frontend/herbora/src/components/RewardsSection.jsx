import React from 'react';

function RewardsSection() {
    const points = 120;

    // Define inline style objects
    const cardStyle = {
        // Adjusted padding for a more square-like feel (equal on all sides)
        padding: '20px', // You can adjust this value as needed
        // Added margin to the container
        margin: '20px auto', // 20px top/bottom margin, auto left/right for centering (if the parent allows)
        border: '1px solid rgba(0, 0, 0, 0.125)',
        borderRadius: '0.25rem',
        backgroundColor: '#fff',
        boxShadow: '0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)',
        maxWidth: '400px' // Optional: Set a max-width to prevent it from becoming too wide
    };

    const headingStyle = {
      
        marginBottom: '1rem'
    };

    const strongStyle = {
        fontWeight: 'bold'
    };

    const alertBaseStyle = {
        padding: '1rem 1rem',
        marginBottom: '1rem',
        border: '1px solid transparent',
        borderRadius: '0.25rem'
    };

    const alertSuccessStyle = {
        ...alertBaseStyle,
        color: '#0f5132',
        backgroundColor: '#d1e7dd',
        borderColor: '#badbcc'
    };

    const alertWarningStyle = {
        ...alertBaseStyle,
        color: '#664d03',
        backgroundColor: '#fff3cd',
        borderColor: '#ffecb5'
    };

    const head={
        fontSize: '1rem',
        marginBottom: '1rem'
    }

    return (
      <div style={cardStyle}>
      
        <p style={head}>You have <strong style={strongStyle}>{points} points</strong>.</p>
        {points >= 100
          ? <div style={alertSuccessStyle}>🎁 Congrats! Eligible for free herbal products!</div>
          : <div style={alertWarningStyle}>Earn more points to claim rewards!</div>}
      </div>
    );
  }

export default RewardsSection;