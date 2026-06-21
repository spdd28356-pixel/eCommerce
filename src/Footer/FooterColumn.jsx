import React from 'react';

function FooterColumn({ title, children }) {
  return (
    <>
      <style>{`
        .footer-column { display: flex; flex-direction: column; gap: 16px; min-width: 200px; }
        .footer-column-title { font-size: 1.25rem; font-weight: 500; color: #ffffff; margin: 0; }
        .footer-links { display: flex; flex-direction: column; gap: 12px; color: #d1d5db; font-size: 0.9rem; list-style: none; padding: 0; margin: 0; }
        .footer-links li { margin: 0; }
      `}</style>
      <div className="footer-column">
        <h3 className="footer-column-title">{title}</h3>
        <ul className="footer-links">
          {children}
        </ul>
      </div>
    </>
  );
}
export default FooterColumn;