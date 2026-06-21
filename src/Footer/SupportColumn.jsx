import React from 'react';
import FooterColumn from './FooterColumn';

function SupportColumn() {
  return (
    <>
      <style>{`
        .footer-link { color: inherit; text-decoration: none; transition: color 0.2s ease; }
        .footer-link:hover { color: #ffffff; text-decoration: underline; }
      `}</style>
      <FooterColumn title="Support">
        <li>111 Bijoy sarani, Dhaka, <br /> DH 1515, Bangladesh.</li>
        <li>
          <a href="mailto:exclusive@gmail.com" className="footer-link">
            exclusive@gmail.com
          </a>
        </li>
        <li>
          <a href="tel:+8801588888999" className="footer-link">
            +88015-88888-999
          </a>
        </li>
      </FooterColumn>
    </>
  );
}
export default SupportColumn;
