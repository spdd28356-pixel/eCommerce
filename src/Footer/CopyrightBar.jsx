import React from 'react';

export default function CopyrightBar() {
  const currentYear = new Date().getFullYear();
  
  const style = {
    borderTop: '1px solid #1f2937',
    marginTop: '48px',
    paddingTop: '24px',
    textAlign: 'center',
    color: '#9ca3af',
    fontSize: '0.875rem',
    width: '100%',
  };

  return (
    <div style={style}>
      <p>&copy; Copyright Rimel {currentYear}. All rights reserved</p>
    </div>
  );
}