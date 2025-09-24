// src/components/Footer.jsx

import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* About Section */}
          <div>
            <h3 className="font-bold text-lg mb-2">Panchayat Samiti Shirala</h3>
            <p className="text-gray-400 text-sm">
              Official government body dedicated to the development and
              administration of the Shirala Taluka.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-2">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400">Government Schemes</a></li>
              <li><a href="#" className="hover:text-blue-400">Announcements</a></li>
              <li><a href="#" className="hover:text-blue-400">Photo Gallery</a></li>
              <li><a href="#" className="hover:text-blue-400">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-2">Contact Us</h3>
            <p className="text-gray-400 text-sm">
              Main Office, Shirala, <br />
              Sangli, Maharashtra, 415408 <br />
              Email: contact@psshirala.gov.in
            </p>
          </div>
        </div>
      </div>
      <div className="bg-gray-900 py-4">
        <p className="text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Panchayat Samiti Shirala. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;