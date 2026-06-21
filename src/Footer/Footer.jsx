import React from 'react';
import SupportColumn from './SupportColumn';
import AccountColumn from './AccountColumn';
import CopyrightBar from './CopyrightBar';
import FooterColumn from './FooterColumn';
import { QuickLink } from './QuickLink';
import InformationColumn from './InformationColumn';
import NewsletterColumn from './NewsletterColumn';

export default function Footer() {
  return (
    <footer className="site-footer">
      <style>{`
        .site-footer { background: #000000; color: #d6d6d6; }
        .footer-container { max-width: 1200px; margin: 0 auto; padding: 40px 20px; }
        .footer-grid { display: flex; flex-wrap: wrap; gap: 40px; justify-content: space-between; }
      `}</style>
      <div className="footer-container">
        

        <div className="footer-grid">   
          

          <SupportColumn />
          

          <AccountColumn />
          

          <InformationColumn />

          <QuickLink />
          
          <NewsletterColumn />

          
        </div>

        <CopyrightBar />
      </div>
    </footer>
  );
}