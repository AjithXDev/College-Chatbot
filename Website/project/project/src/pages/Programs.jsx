import './Programs.css';

function Programs() {
  const programs = [
    {
      title: 'Computer Science & Engineering',
      duration: '4 Years',
      degree: 'B.Tech',
      image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Master the fundamentals of computer science, software development, artificial intelligence, and data science.',
      highlights: [
        'Advanced Programming Languages',
        'Machine Learning & AI',
        'Cloud Computing & DevOps',
        'Cybersecurity'
      ]
    },
    {
      title: 'Mechanical Engineering',
      duration: '4 Years',
      degree: 'B.Tech',
      image: 'https://images.pexels.com/photos/159298/gears-cogs-machine-machinery-159298.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Design, analyze, and manufacture mechanical systems with cutting-edge technology and sustainable practices.',
      highlights: [
        'Thermodynamics & Fluid Mechanics',
        'CAD/CAM & 3D Modeling',
        'Robotics & Automation',
        'Manufacturing Processes'
      ]
    },
    {
      title: 'Electrical Engineering',
      duration: '4 Years',
      degree: 'B.Tech',
      image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Explore power systems, electronics, control systems, and renewable energy technologies.',
      highlights: [
        'Power Systems & Distribution',
        'Digital Electronics',
        'Renewable Energy Systems',
        'Control Systems & Automation'
      ]
    },
    {
      title: 'Civil Engineering',
      duration: '4 Years',
      degree: 'B.Tech',
      image: 'https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Build and design infrastructure, sustainable buildings, and transportation systems for the future.',
      highlights: [
        'Structural Design & Analysis',
        'Geotechnical Engineering',
        'Transportation Engineering',
        'Environmental Engineering'
      ]
    },
    {
      title: 'Electronics & Communication Engineering',
      duration: '4 Years',
      degree: 'B.Tech',
      image: 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Develop expertise in communication systems, VLSI design, embedded systems, and signal processing.',
      highlights: [
        'VLSI Design',
        'Wireless Communication',
        'Embedded Systems',
        'Signal Processing'
      ]
    },
    {
      title: 'Chemical Engineering',
      duration: '4 Years',
      degree: 'B.Tech',
      image: 'https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Transform raw materials into valuable products through chemical processes and sustainable methods.',
      highlights: [
        'Chemical Process Design',
        'Thermodynamics',
        'Process Control',
        'Biochemical Engineering'
      ]
    },
    {
      title: 'Aerospace Engineering',
      duration: '4 Years',
      degree: 'B.Tech',
      image: 'https://images.pexels.com/photos/87009/aircraft-jet-landing-cloud-87009.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Design and develop aircraft, spacecraft, satellites, and missiles with advanced aerodynamics knowledge.',
      highlights: [
        'Aerodynamics',
        'Aircraft Structures',
        'Propulsion Systems',
        'Space Technology'
      ]
    },
    {
      title: 'Biotechnology Engineering',
      duration: '4 Years',
      degree: 'B.Tech',
      image: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Apply biological principles to develop innovative solutions in healthcare, agriculture, and industry.',
      highlights: [
        'Genetic Engineering',
        'Bioprocess Engineering',
        'Bioinformatics',
        'Pharmaceutical Technology'
      ]
    }
  ];

  return (
    <div className="programs-page">
      <section className="programs-hero">
        <div className="programs-hero-overlay"></div>
        <div className="container">
          <h1>Engineering Programs</h1>
          <p>Choose from our comprehensive range of undergraduate engineering programs designed to prepare you for the future</p>
        </div>
      </section>

      <section className="programs-content">
        <div className="container">
          <div className="programs-intro">
            <h2>Discover Your Path</h2>
            <p>Our engineering programs combine rigorous academics with hands-on learning experiences. Each program is carefully designed to meet industry standards and prepare students for successful careers.</p>
          </div>

          <div className="programs-list">
            {programs.map((program, index) => (
              <div key={index} className="program-detail-card">
                <div className="program-detail-image">
                  <img src={program.image} alt={program.title} />
                  <div className="program-badge">{program.degree}</div>
                </div>
                <div className="program-detail-content">
                  <h3>{program.title}</h3>
                  <div className="program-meta">
                    <span className="program-duration">⏱ {program.duration}</span>
                    <span className="program-degree">🎓 {program.degree}</span>
                  </div>
                  <p>{program.description}</p>
                  <div className="program-highlights">
                    <h4>Key Areas of Study</h4>
                    <ul>
                      {program.highlights.map((highlight, idx) => (
                        <li key={idx}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                  <button className="apply-btn">Apply Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="programs-features">
        <div className="container">
          <h2>What Makes Our Programs Stand Out</h2>
          <div className="features-grid-programs">
            <div className="program-feature">
              <div className="feature-number">01</div>
              <h3>Industry-Aligned Curriculum</h3>
              <p>Our programs are designed in collaboration with industry experts to ensure relevance and employability</p>
            </div>
            <div className="program-feature">
              <div className="feature-number">02</div>
              <h3>Hands-On Learning</h3>
              <p>Gain practical experience through labs, projects, internships, and industrial training</p>
            </div>
            <div className="program-feature">
              <div className="feature-number">03</div>
              <h3>Research Opportunities</h3>
              <p>Engage in cutting-edge research projects and contribute to innovative solutions</p>
            </div>
            <div className="program-feature">
              <div className="feature-number">04</div>
              <h3>Global Certifications</h3>
              <p>Earn internationally recognized certifications alongside your degree</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Programs;
