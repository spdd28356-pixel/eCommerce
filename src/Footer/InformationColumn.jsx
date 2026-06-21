import React from 'react';
import FooterColumn from './FooterColumn';

function InformationColumn() {
  const links = [
    { name: 'About Us', href: '/about' },
    { name: 'Delivery Info', href: '/delivery' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms & Conditions', href: '/terms' },
  ];

  return (
    <>
      <style>{`
        .footer-link { color: inherit; text-decoration: none; transition: color 0.2s ease; }
        .footer-link:hover { color: #ffffff; text-decoration: underline; }
      `}</style>
      <FooterColumn title="Information">
        {links.map((link, index) => (
          <li key={index}>
            <a href={link.href} className="footer-link">
              {link.name}
            </a>
          </li>
        ))}
      </FooterColumn>
    </>
  );
}
export default InformationColumn;
