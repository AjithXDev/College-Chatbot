import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <div className="footer-logo">
              <div className="footer-logo-icon">PIET</div>
              <div className="footer-logo-text">
                <h3>Premier Institute</h3>
                <p>Engineering Excellence Since 1995</p>
              </div>
            </div>
            <p className="footer-description">
              Nurturing innovative minds and shaping the future of engineering through world-class education and research.
            </p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/programs">Programs</Link></li>
              <li><Link to="/admissions">Admissions</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Programs</h4>
            <ul>
              <li><Link to="/programs">Computer Science</Link></li>
              <li><Link to="/programs">Mechanical Engineering</Link></li>
              <li><Link to="/programs">Civil Engineering</Link></li>
              <li><Link to="/programs">Electrical Engineering</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul className="contact-info">
              <li>
                <strong>Address:</strong><br />
                123 University Avenue<br />
                Tech City, TC 12345
              </li>
              <li>
                <strong>Phone:</strong><br />
                +1 (555) 123-4567
              </li>
              <li>
                <strong>Email:</strong><br />
                info@piet.edu
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Premier Institute of Engineering & Technology. All rights reserved.</p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook">Facebook</a>
            <a href="#" aria-label="Twitter">Twitter</a>
            <a href="#" aria-label="LinkedIn">LinkedIn</a>
            <a href="#" aria-label="Instagram">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
