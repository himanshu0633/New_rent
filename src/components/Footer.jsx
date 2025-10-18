import React from 'react';


export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Company Info */}
          <div>
            <h3>YourCompany</h3>
            <p>
              Building amazing digital experiences for our clients since 2020.
            </p>
            <div className="footer-icons">
              {/* Replace these SVGs with FontAwesome if needed */}
              <a href="#"><svg viewBox="0 0 24 24"><path d="M22 12c0..." /></svg></a>
              <a href="#"><svg viewBox="0 0 24 24"><path d="M8.29..." /></svg></a>
              <a href="#"><svg viewBox="0 0 24 24"><path d="M12.315..." /></svg></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">Services</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3>Services</h3>
            <ul>
              <li><a href="#">Web Development</a></li>
              <li><a href="#">App Development</a></li>
              <li><a href="#">UI/UX Design</a></li>
              <li><a href="#">Digital Marketing</a></li>
              <li><a href="#">SEO Services</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3>Contact Us</h3>
            <address>
              <p>123 Business Ave</p>
              <p>New York, NY 10001</p>
              <p>Email: info@yourcompany.com</p>
              <p>Phone: (123) 456-7890</p>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} YourCompany. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
