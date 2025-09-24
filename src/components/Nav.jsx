// src/components/Nav.jsx

import React from "react";
import { Link } from "react-router-dom";

const Nav = ({ isMobile = false, closeMenu }) => {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Departments", href: "/departments" },
    { name: "News", href: "/news" },
    { name: "Contact", href: "/contact" },
  ];

  // Desktop navigation styles
  const desktopNav = "flex items-center space-x-6";
  // Mobile navigation styles
  const mobileNav = "flex flex-col items-center space-y-4 py-4";

  return (
    <nav>
      <ul className={isMobile ? mobileNav : desktopNav}>
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link
              to={link.href}
              className={
                isMobile
                  ? "text-gray-800 font-semibold text-lg hover:text-blue-600"
                  : "text-gray-600 font-semibold hover:text-blue-600 transition-colors duration-300"
              }
              // Close menu on link click in mobile view
              onClick={isMobile ? closeMenu : undefined}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;
