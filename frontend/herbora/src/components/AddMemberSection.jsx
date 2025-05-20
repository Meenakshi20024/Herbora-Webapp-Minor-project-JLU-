import { useState, useRef } from 'react';

function AddMemberSection({ addMember }) {
  const [name, setName] = useState('');
  const [showToast, setShowToast] = useState(false); // State to control toast visibility
  const toastTimeoutRef = useRef(null); // Ref to store the timeout ID for auto-hiding

  const handleAdd = () => {
    if (name.trim() !== '') {
      addMember(name.trim());
      setName('');

      // Show the toast
      setShowToast(true);

      // Clear any existing timeout
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }

      // Set a timeout to hide the toast after a few seconds (optional, but common for toasts)
      toastTimeoutRef.current = setTimeout(() => {
        setShowToast(false);
      }, 3000); // Hide after 3 seconds
    }
  };

  const handleCloseToast = () => {
    setShowToast(false);
    // Clear the timeout if the user closes it manually
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
  };

  // Define inline style objects
  const cardStyle = {
    padding: '1.5rem', // Equivalent to Bootstrap's p-4
    marginBottom: '1.5rem', // Equivalent to Bootstrap's mb-4
    border: '1px solid rgba(0, 0, 0, 0.125)', // Standard Bootstrap card border
    borderRadius: '0.25rem', // Standard Bootstrap card border-radius
    backgroundColor: '#fff', // Standard Bootstrap card background
    boxShadow: '0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)' // Standard Bootstrap shadow-sm
  };

  const headingStyle = {
    marginBottom: '1rem' // Equivalent to Bootstrap's mb-3
  };

  const flexContainerStyle = {
    display: 'flex', // Equivalent to Bootstrap's d-flex
    alignItems: 'center' // Optional: Align items vertically in the flex container
  };

  const inputStyle = {
    flexGrow: 1, // Make the input take up available space (like form-control)
    marginRight: '0.5rem', // Equivalent to Bootstrap's me-2 (0.5rem)
    padding: '0.375rem 0.75rem', // Standard Bootstrap form-control padding
    fontSize: '1rem', // Standard Bootstrap form-control font size
    lineHeight: 1.5, // Standard Bootstrap form-control line height
    color: '#212529', // Standard Bootstrap form-control text color
    backgroundColor: '#fff', // Standard Bootstrap form-control background color
    backgroundClip: 'padding-box', // Standard Bootstrap form-control background clip
    border: '1px solid #ced4da', // Standard Bootstrap form-control border color
    borderRadius: '0.25rem', // Standard Bootstrap form-control border-radius
    transition: 'border-color .15s ease-in-out, box-shadow .15s ease-in-out' // Standard Bootstrap transition
    // You might also need styles for focus states (outline, border-color, box-shadow)
    // which are harder to apply inline without psuedo-selectors.
  };

  const buttonStyle = {
    display: 'inline-block', // Standard Bootstrap button display
    fontWeight: 400, // Standard Bootstrap button font weight
    lineHeight: 1.5, // Standard Bootstrap button line height
    color: '#fff', // Standard Bootstrap btn-primary text color
    backgroundColor: '#0d6efd', // Standard Bootstrap btn-primary background color
    borderColor: '#0d6efd', // Standard Bootstrap btn-primary border color
    textAlign: 'center', // Standard Bootstrap button text align
    textDecoration: 'none', // Standard Bootstrap button text decoration
    verticalAlign: 'middle', // Standard Bootstrap button vertical align
    cursor: 'pointer', // Standard Bootstrap button cursor
    userSelect: 'none', // Standard Bootstrap button user select
    border: '1px solid transparent', // Standard Bootstrap button border
    padding: '0.375rem 0.75rem', // Standard Bootstrap button padding
    fontSize: '1rem', // Standard Bootstrap button font size
    borderRadius: '0.25rem', // Standard Bootstrap button border-radius
    transition: 'color .15s ease-in-out, background-color .15s ease-in-out, border-color .15s ease-in-out, box-shadow .15s ease-in-out' // Standard Bootstrap transition
    // Again, hover/active/focus states are harder inline.
  };

  // Styles for the Toast component
  // We'll add 'display: none' when showToast is false
  const toastStyle = {
    position: 'fixed', // Equivalent to Bootstrap's position-fixed
    bottom: '1rem', // Equivalent to Bootstrap's bottom-0 (assuming 1rem is bottom) and m-4 (which adds margin)
    right: '1rem', // Equivalent to Bootstrap's end-0 (assuming 1rem is right) and m-4
    zIndex: 1090, // Standard Bootstrap toast z-index
    display: showToast ? 'flex' : 'none', // Control visibility using state
    alignItems: 'center', // Equivalent to Bootstrap's align-items-center
    color: '#fff', // Equivalent to Bootstrap's text-bg-success
    backgroundColor: 'rgba(25, 135, 84, 0.85)', // Standard Bootstrap text-bg-success with some opacity
    border: '1px solid transparent', // Equivalent to Bootstrap's border-0
    borderRadius: '0.25rem', // Standard Bootstrap toast border-radius
    minWidth: '350px', // Standard Bootstrap toast min-width
    // Optional: Add transition for fading in/out
    opacity: showToast ? 1 : 0,
    transition: 'opacity 0.3s ease-in-out',
    pointerEvents: showToast ? 'auto' : 'none', // Prevent clicks when hidden
  };

  const toastFlexContainerStyle = {
    display: 'flex', // Equivalent to Bootstrap's d-flex
    width: '100%' // Ensure the flex container takes full width
  };

  const toastBodyStyle = {
    padding: '0.75rem 1rem', // Standard Bootstrap toast-body padding
    wordBreak: 'break-word', // Standard Bootstrap toast-body word-break
    flexGrow: 1 // Allow the body to take available space
  };

  const toastCloseButtonStyle = {
    boxSizing: 'content-box', // Standard Bootstrap close button sizing
    width: '1em', // Standard Bootstrap close button width
    height: '1em', // Standard Bootstrap close button height
    padding: '0.25em 0.25em', // Standard Bootstrap close button padding
    color: '#000', // Standard Bootstrap close button color (usually inherit or specific)
    background: 'transparent url("data:image/svg+xml,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 16 16\' fill=\'%23000\'%3e%3cpath d=\'M.293.293a1 1 0 0 1 1.414 0L8 6.586 14.293.293a1 1 1 1 1 1.414 1.414L9.414 8l6.293 6.293a1 1 0 0 1-1.414 1.414L8 9.414l-6.293 6.293a1 1 0 0 1-1.414-1.414L6.586 8 .293 1.707a1 1 0 0 1 0-1.414z\'/%3e%3c/svg%3e") center / 1em auto no-repeat', // Standard Bootstrap close button background (SVG icon)
    border: 0, // Standard Bootstrap close button border
    borderRadius: '0.25rem', // Standard Bootstrap close button border-radius
    opacity: '.5', // Standard Bootstrap close button opacity
    margin: 'auto', // Equivalent to Bootstrap's m-auto
    marginRight: '0.5rem', // Equivalent to Bootstrap's me-2
    filter: 'invert(1) grayscale(100%) brightness(200%)', // To make the close button white for text-bg-success
    cursor: 'pointer' // Add cursor pointer for interactivity
  };


  return (
    <div style={cardStyle}> {/* Apply card styles */}
      <h3 style={headingStyle}>Add New Member</h3> {/* Apply heading styles */}
      <div style={flexContainerStyle}> {/* Apply flex container styles */}
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          style={inputStyle} // Apply input styles
          placeholder="Enter name"
        />
        <button style={buttonStyle} onClick={handleAdd}>Add</button> {/* Apply button styles */}
      </div>

      {/* Toast Notification - Rendered conditionally based on showToast state */}
      {showToast && (
        <div
          // Removed ref={toastRef} as it's no longer needed for Bootstrap JS
          style={toastStyle} // Apply toast container styles
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
        >
          <div style={toastFlexContainerStyle}> {/* Apply toast flex container styles */}
            <div style={toastBodyStyle}> {/* Apply toast body styles */}
              ✅ Member Added Successfully!
            </div>
            <button
              type="button"
              style={toastCloseButtonStyle} // Apply close button styles
              aria-label="Close"
              onClick={handleCloseToast} // Add click handler to close the toast
            ></button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AddMemberSection;