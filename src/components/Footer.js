import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner container">
        <div className="footer-branding">
          <div className="footer-logo">
            <span className="footer-logo-mark">B</span>
          </div>
          <p className="footer-copy">
            Independent developer building thoughtful web and mobile products.
          </p>
        </div>

        <div className="footer-links-group">
          <h4>Explore</h4>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-contact-group">
          <h4>Connect</h4>
          <a href="mailto:bolajionatunde@gmail.com">bolajionatunde@gmail.com</a>
          <div className="footer-social">
            <a href="https://github.com/bsonatunde" target="_blank" rel="noopener noreferrer" aria-label="Github">
              <Github size={18} />
            </a>
            <a href="https://www.linkedin.com/in/bolaji-onatunde-b42130100/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="mailto:bolajionatunde@gmail.com" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} B. All rights reserved.</p>
        <p>Based in Lagos, Nigeria.</p>
      </div>
    </footer>
  );
};

export default Footer;
