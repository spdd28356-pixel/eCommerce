import React from 'react';

function NewsletterColumn() {
  return (
    <>
      <style>{`
        .newsletter-column { display: flex; flex-direction: column; gap: 16px; min-width: 200px; }
        .newsletter-title { font-size: 1.25rem; font-weight: 500; color: #ffffff; margin: 0; }
        .newsletter-subtitle { color: #d1d5db; font-size: 0.9rem; margin: 0; }
        .newsletter-form { display: flex; flex-direction: column; gap: 12px; }
        .newsletter-input { padding: 10px 12px; border: 1px solid #4b5563; background-color: transparent; color: #d6d6d6; border-radius: 4px; }
        .newsletter-input::placeholder { color: #9ca3af; }
        .newsletter-btn { padding: 10px 16px; background-color: #db4444; color: white; border: none; border-radius: 4px; cursor: pointer; transition: background 0.2s ease; }
        .newsletter-btn:hover { background-color: #e03333; }
      `}</style>
      <div className="newsletter-column">
        <h3 className="newsletter-title">Our Newsletter</h3>
        <p className="newsletter-subtitle">Subscribe to get special offers and updates!</p>
        <form className="newsletter-form">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="newsletter-input"
            required 
          />
          <button type="submit" className="newsletter-btn">Subscribe</button>
        </form>
      </div>
    </>
  );
}
export default NewsletterColumn;
