import React from 'react'; // Import React if you're using JSX

function MembersSection({ members }) {

  // Define inline style objects
  const cardStyle = {
    padding: '1.5rem', // Equivalent to Bootstrap's p-4
    marginBottom: '1.5rem', // Equivalent to Bootstrap's mb-4
    border: '1px solid rgba(0, 0, 0, 0.125)', // Standard Bootstrap card border
    borderRadius: '0.25rem', // Standard Bootstrap card border-radius
    backgroundColor: '#fff', // Standard Bootstrap card background
    boxShadow: '0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)' // Standard Bootstrap shadow-sm
  };

  const listGroupStyle = {
    paddingLeft: 0, // Equivalent to Bootstrap's list-group (removes default ul padding)
    marginBottom: '1rem', // Standard Bootstrap list-group bottom margin
    borderRadius: '0.25rem', // Standard Bootstrap list-group border-radius
    listStyle: 'none' // Equivalent to Bootstrap's list-group (removes default bullet points)
  };

  const listItemStyle = {
    position: 'relative', // Standard Bootstrap list-group-item position
    display: 'block', // Standard Bootstrap list-group-item display
    padding: '0.75rem 1.25rem', // Standard Bootstrap list-group-item padding
    backgroundColor: '#fff', // Standard Bootstrap list-group-item background
    border: '1px solid rgba(0, 0, 0, 0.125)', // Standard Bootstrap list-group-item border
    // Styles for handling borders between items (more complex inline)
    // Bootstrap uses CSS selectors like .list-group-item + .list-group-item
    // to add a top border to subsequent items. Replicating this perfectly inline
    // for every item is not straightforward. We'll add a general top border
    // and rely on the first item's border being handled by the container's border-radius.
    // A more robust inline approach would require checking the index.
    // For simplicity here, we'll apply a top border to all items except the first.
  };

   // Style for the first list item to handle the top border and border-radius
   const firstListItemStyle = {
    ...listItemStyle,
    borderTopLeftRadius: '0.25rem',
    borderTopRightRadius: '0.25rem',
    borderTopWidth: '1px' // Ensure the top border is present for the first item
   };

    // Style for subsequent list items
    const subsequentListItemStyle = {
        ...listItemStyle,
        borderTopWidth: '0' // Remove the top border for subsequent items
    };

    // Style for the last list item to handle the bottom border and border-radius
    const lastListItemStyle = {
        ...listItemStyle,
        borderBottomLeftRadius: '0.25rem',
        borderBottomRightRadius: '0.25rem',
        borderBottomWidth: '1px' // Ensure the bottom border is present for the last item
    };


  return (
    <div style={cardStyle}> {/* Apply card styles */}
      {/* Added a heading for context, optional */}
      <h4 style={{ marginBottom: '1rem' }}>Members List</h4>
      <ul style={listGroupStyle}> {/* Apply list group styles */}
        {members.map((name, index) => {
            // Determine the style based on the index
            let currentItemStyle = subsequentListItemStyle; // Default for items after the first
            if (index === 0) {
                currentItemStyle = firstListItemStyle; // Apply first item style
            }
            if (index === members.length - 1 && index !== 0) {
                 currentItemStyle = lastListItemStyle; // Apply last item style if not the only item
            } else if (index === members.length - 1 && index === 0) {
                 // If it's the only item, it needs both top and bottom radius
                 currentItemStyle = {
                    ...firstListItemStyle,
                    ...lastListItemStyle,
                    borderTopWidth: '1px', // Ensure top border
                    borderBottomWidth: '1px' // Ensure bottom border
                 };
            }


            return (
              <li key={index} style={currentItemStyle}>
                {name}
              </li>
            );
        })}
      </ul>
    </div>
  );
}

export default MembersSection;