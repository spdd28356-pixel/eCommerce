import React from 'react';
import FooterColumn from './FooterColumn';

function AccountColumn() {
  const links = [
    { name: 'My Account', href: '/account' },
    { name: 'Login / Register', href: '/login' },
    { name: 'Cart', href: '/cart' },
    { name: 'Wishlist', href: '/wishlist' },
    { name: 'Shop', href: '/shop' },
  ];

  return (
    <>
      <style>{`
        .footer-link { color: inherit; text-decoration: none; transition: color 0.2s ease; }
        .footer-link:hover { color: #ffffff; text-decoration: underline; }
      `}</style>
      <FooterColumn title="Account">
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
export default AccountColumn;