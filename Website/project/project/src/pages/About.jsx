import './About.css';

function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="container">
          <h1>About PIET</h1>
          <p>Building Tomorrow's Engineers Today</p>
        </div>
      </section>

      <section className="about-intro">
        <div className="container">
          <div className="about-intro-grid">
            <div className="about-intro-image">
              <img src="https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Campus Building" />
            </div>
            <div className="about-intro-text">
              <h2>Welcome to Premier Institute of Engineering & Technology</h2>
              <p>Since 1995, PIET has been at the forefront of engineering education, combining academic excellence with practical innovation. Our commitment to quality education has made us one of the most sought-after engineering institutions.</p>
              <p>We believe in nurturing not just engineers, but leaders who will shape the future through innovation, sustainability, and ethical practices.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-vision">
        <div className="container">
          <div className="mission-vision-grid">
            <div className="mission-card">
              <div className="mv-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>To provide world-class engineering education that empowers students with knowledge, skills, and values to become innovative leaders and contribute to society's advancement through cutting-edge research and sustainable practices.</p>
            </div>
            <div className="vision-card">
              <div className="mv-icon">🔭</div>
              <h3>Our Vision</h3>
              <p>To be recognized globally as a premier institution of engineering excellence, fostering innovation, research, and entrepreneurship while maintaining the highest standards of academic integrity and social responsibility.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <h2>Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">💡</div>
              <h4>Innovation</h4>
              <p>Encouraging creative thinking and pioneering solutions</p>
            </div>
            <div className="value-card">
              <div className="value-icon">⚖️</div>
              <h4>Integrity</h4>
              <p>Upholding ethical standards in all endeavors</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h4>Collaboration</h4>
              <p>Building partnerships for collective success</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌱</div>
              <h4>Sustainability</h4>
              <p>Promoting environmental responsibility</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌟</div>
              <h4>Excellence</h4>
              <p>Striving for the highest quality in education</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌍</div>
              <h4>Diversity</h4>
              <p>Embracing inclusive and global perspectives</p>
            </div>
          </div>
        </div>
      </section>

      <section className="achievements">
        <div className="container">
          <h2>Our Achievements</h2>
          <div className="achievements-grid">
            <div className="achievement-card">
              <div className="achievement-icon">🏆</div>
              <h4>Top 50 Engineering College</h4>
              <p>Ranked among the top 50 engineering institutions nationally</p>
            </div>
            <div className="achievement-card">
              <div className="achievement-icon">📚</div>
              <h4>NAAC A+ Accredited</h4>
              <p>Awarded highest grade by National Assessment and Accreditation Council</p>
            </div>
            <div className="achievement-card">
              <div className="achievement-icon">🔬</div>
              <h4>Research Excellence</h4>
              <p>Over 500 research papers published in international journals</p>
            </div>
            <div className="achievement-card">
              <div className="achievement-icon">💼</div>
              <h4>95% Placement Rate</h4>
              <p>Consistent high placement record with top companies</p>
            </div>
          </div>
        </div>
      </section>

      <section className="facilities">
        <div className="container">
          <h2>World-Class Facilities</h2>
          <div className="facilities-grid">
            <div className="facility-card">
              <img src="https://images.pexels.com/photos/2312369/pexels-photo-2312369.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Library" />
              <div className="facility-content">
                <h4>Modern Library</h4>
                <p>Extensive collection of books, journals, and digital resources</p>
              </div>
            </div>
            <div className="facility-card">
              <img src="https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Labs" />
              <div className="facility-content">
                <h4>Advanced Laboratories</h4>
                <p>State-of-the-art labs with cutting-edge equipment</p>
              </div>
            </div>
            <div className="facility-card">
              <img src="https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Sports" />
              <div className="facility-content">
                <h4>Sports Complex</h4>
                <p>Comprehensive facilities for indoor and outdoor sports</p>
              </div>
            </div>
            <div className="facility-card">
              <img src="https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Hostel" />
              <div className="facility-content">
                <h4>Residential Campus</h4>
                <p>Comfortable hostels with modern amenities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="leadership">
        <div className="container">
          <h2>Our Leadership</h2>
          <div className="leadership-grid">
            <div className="leader-card">
              <div className="leader-image">
                <img src="https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Director" />
              </div>
              <h4>Dr. Rajesh Kumar</h4>
              <p className="leader-title">Director</p>
              <p className="leader-bio">Ph.D. in Engineering, 25+ years of academic excellence</p>
            </div>
            <div className="leader-card">
              <div className="leader-image">
                <img src="https://images.pexels.com/photos/3760809/pexels-photo-3760809.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Dean" />
              </div>
              <h4>Dr. Priya Sharma</h4>
              <p className="leader-title">Dean of Academics</p>
              <p className="leader-bio">Ph.D. in Computer Science, Expert in AI and Machine Learning</p>
            </div>
            <div className="leader-card">
              <div className="leader-image">
                <img src="https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400" alt="HOD" />
              </div>
              <h4>Dr. Amit Patel</h4>
              <p className="leader-title">Head of Research</p>
              <p className="leader-bio">Ph.D. in Mechanical Engineering, 50+ research publications</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
