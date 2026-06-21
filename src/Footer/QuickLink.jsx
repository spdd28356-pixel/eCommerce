import React from 'react';
import FooterColumn from './FooterColumn';

export const QuickLink = () => {
  const links = [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Use', href: '/terms' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <style>{`
        .footer-link { color: inherit; text-decoration: none; transition: color 0.2s ease; }
        .footer-link:hover { color: #ffffff; text-decoration: underline; }
      `}</style>
      <FooterColumn title="Quick Link">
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
};

