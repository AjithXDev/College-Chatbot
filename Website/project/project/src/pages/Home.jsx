import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-background">
          <div className="hero-overlay"></div>
          <img src="https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="Campus" />
        </div>
        <div className="container hero-content">
          <h1 className="hero-title">Shape Your Engineering Future</h1>
          <p className="hero-subtitle">Premier Institute of Engineering & Technology empowers the next generation of innovators and problem-solvers</p>
          <div className="hero-buttons">
            <Link to="/admissions" className="btn-primary">Apply Now</Link>
            <Link to="/programs" className="btn-secondary">Explore Programs</Link>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">25+</div>
              <div className="stat-label">Years of Excellence</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">8</div>
              <div className="stat-label">Engineering Programs</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">5000+</div>
              <div className="stat-label">Students Enrolled</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">95%</div>
              <div className="stat-label">Placement Rate</div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose PIET?</h2>
            <p>Experience world-class engineering education with cutting-edge facilities and expert faculty</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎓</div>
              <h3>Expert Faculty</h3>
              <p>Learn from industry professionals and renowned academicians with years of experience</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔬</div>
              <h3>State-of-the-Art Labs</h3>
              <p>Access modern laboratories equipped with the latest technology and equipment</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💼</div>
              <h3>Industry Partnerships</h3>
              <p>Collaborate with leading companies through internships and placement programs</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌐</div>
              <h3>Global Exposure</h3>
              <p>Participate in international exchange programs and global research initiatives</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Award-Winning Research</h3>
              <p>Engage in groundbreaking research projects and innovation challenges</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h3>Student Support</h3>
              <p>Receive comprehensive academic and career guidance throughout your journey</p>
            </div>
          </div>
        </div>
      </section>

      <section className="programs-preview">
        <div className="container">
          <div className="section-header">
            <h2>Our Engineering Programs</h2>
            <p>Choose from a diverse range of specialized engineering disciplines</p>
          </div>
          <div className="programs-grid">
            <div className="program-card">
              <div className="program-image">
                <img src="https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Computer Science" />
              </div>
              <div className="program-content">
                <h3>Computer Science & Engineering</h3>
                <p>Master programming, AI, machine learning, and software development</p>
                <Link to="/programs" className="program-link">Learn More →</Link>
              </div>
            </div>
            <div className="program-card">
              <div className="program-image">
                <img src="https://images.pexels.com/photos/159298/gears-cogs-machine-machinery-159298.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Mechanical Engineering" />
              </div>
              <div className="program-content">
                <h3>Mechanical Engineering</h3>
                <p>Design innovative mechanical systems and advanced manufacturing solutions</p>
                <Link to="/programs" className="program-link">Learn More →</Link>
              </div>
            </div>
            <div className="program-card">
              <div className="program-image">
                <img src="https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Electrical Engineering" />
              </div>
              <div className="program-content">
                <h3>Electrical Engineering</h3>
                <p>Explore power systems, electronics, and renewable energy technologies</p>
                <Link to="/programs" className="program-link">Learn More →</Link>
              </div>
            </div>
          </div>
          <div className="programs-cta">
            <Link to="/programs" className="btn-primary">View All Programs</Link>
          </div>
        </div>
      </section>

      <section className="campus-life">
        <div className="container">
          <div className="campus-life-content">
            <div className="campus-life-text">
              <h2>Experience Campus Life</h2>
              <p>At PIET, education goes beyond the classroom. Our vibrant campus offers a perfect blend of academic rigor and extracurricular activities.</p>
              <ul className="campus-features">
                <li>Modern residential facilities</li>
                <li>Sports and fitness centers</li>
                <li>Cultural clubs and technical societies</li>
                <li>Annual tech fests and hackathons</li>
                <li>Library with extensive digital resources</li>
              </ul>
              <Link to="/about" className="btn-secondary">Discover More</Link>
            </div>
            <div className="campus-life-image">
              <img src="https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Campus Life" />
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Engineering Journey?</h2>
            <p>Join thousands of successful engineers who started their careers at PIET</p>
            <Link to="/admissions" className="btn-primary large">Apply for Admission</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
