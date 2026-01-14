import { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>
        <div className="container">
          <h1>Get in Touch</h1>
          <p>We're here to answer your questions and help you begin your engineering journey</p>
        </div>
      </section>

      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Contact Information</h2>
              <p className="contact-intro">Have questions? We're happy to help. Reach out to us through any of the following channels.</p>

              <div className="info-cards">
                <div className="info-card">
                  <div className="info-icon">📍</div>
                  <div className="info-content">
                    <h4>Visit Us</h4>
                    <p>Premier Institute of Engineering & Technology<br />123 University Avenue<br />Tech City, TC 12345</p>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon">📞</div>
                  <div className="info-content">
                    <h4>Call Us</h4>
                    <p>Main Office: +1 (555) 123-4567<br />Admissions: +1 (555) 123-4568<br />Mon-Fri: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon">✉️</div>
                  <div className="info-content">
                    <h4>Email Us</h4>
                    <p>General: info@piet.edu<br />Admissions: admissions@piet.edu<br />Support: support@piet.edu</p>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon">🌐</div>
                  <div className="info-content">
                    <h4>Follow Us</h4>
                    <div className="social-links">
                      <a href="#">Facebook</a>
                      <a href="#">Twitter</a>
                      <a href="#">LinkedIn</a>
                      <a href="#">Instagram</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-container">
              <h2>Send Us a Message</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="admissions">Admissions Inquiry</option>
                    <option value="programs">Program Information</option>
                    <option value="campus">Campus Visit</option>
                    <option value="scholarships">Scholarships</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Tell us more about your inquiry..."
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="map-section">
        <div className="container">
          <h2>Find Us on the Map</h2>
          <div className="map-container">
            <div className="map-placeholder">
              <div className="map-content">
                <div className="map-icon">📍</div>
                <h3>Premier Institute of Engineering & Technology</h3>
                <p>123 University Avenue, Tech City, TC 12345</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="departments">
        <div className="container">
          <h2>Department Contacts</h2>
          <div className="departments-grid">
            <div className="department-card">
              <h4>Admissions Office</h4>
              <p>📧 admissions@piet.edu</p>
              <p>📞 +1 (555) 123-4568</p>
            </div>
            <div className="department-card">
              <h4>Academic Affairs</h4>
              <p>📧 academics@piet.edu</p>
              <p>📞 +1 (555) 123-4569</p>
            </div>
            <div className="department-card">
              <h4>Student Services</h4>
              <p>📧 students@piet.edu</p>
              <p>📞 +1 (555) 123-4570</p>
            </div>
            <div className="department-card">
              <h4>Financial Aid</h4>
              <p>📧 financialaid@piet.edu</p>
              <p>📞 +1 (555) 123-4571</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
