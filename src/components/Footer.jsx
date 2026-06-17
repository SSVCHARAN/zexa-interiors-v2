import { Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <a href="#home" className="footer-logo">
              ZEXA <span>DESIGNS</span>
            </a>
            <p>
              Transforming spaces into extraordinary experiences. We are a luxury interior design studio dedicated to creating timeless, elegant, and functional environments.
            </p>
            <div className="social-links">
            </div>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>
            <ul>
              <li>
                <MapPin size={18} />
                <span>123 Design Boulevard, Creative District, NY 10001</span>
              </li>
              <li>
                <Phone size={18} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li>
                <Mail size={18} />
                <span>hello@zexadesigns.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Zexa Designs. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
