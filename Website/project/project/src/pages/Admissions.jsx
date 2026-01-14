import './Admissions.css';

function Admissions() {
  return (
    <div className="admissions-page">
      <section className="admissions-hero">
        <div className="admissions-hero-overlay"></div>
        <div className="container">
          <h1>Admissions 2024-25</h1>
          <p>Begin your journey towards engineering excellence</p>
        </div>
      </section>

      <section className="admissions-process">
        <div className="container">
          <div className="section-header">
            <h2>Admission Process</h2>
            <p>Follow these simple steps to apply for admission</p>
          </div>
          <div className="process-timeline">
            <div className="process-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Online Application</h3>
                <p>Fill out the online application form with accurate details and upload required documents</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Entrance Exam</h3>
                <p>Appear for the entrance examination or submit your JEE/SAT scores</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Document Verification</h3>
                <p>Submit all required documents for verification and background check</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Admission Offer</h3>
                <p>Receive your admission offer letter and complete enrollment formalities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="eligibility">
        <div className="container">
          <div className="eligibility-grid">
            <div className="eligibility-content">
              <h2>Eligibility Criteria</h2>
              <div className="criteria-list">
                <div className="criteria-item">
                  <div className="criteria-icon">📚</div>
                  <div className="criteria-text">
                    <h4>Academic Qualification</h4>
                    <p>Passed 10+2 with Physics, Chemistry, and Mathematics with minimum 60% aggregate</p>
                  </div>
                </div>
                <div className="criteria-item">
                  <div className="criteria-icon">📝</div>
                  <div className="criteria-text">
                    <h4>Entrance Exam</h4>
                    <p>Valid score in JEE Main, JEE Advanced, or state entrance examination</p>
                  </div>
                </div>
                <div className="criteria-item">
                  <div className="criteria-icon">🎓</div>
                  <div className="criteria-text">
                    <h4>Age Limit</h4>
                    <p>Candidates should be 17 years or above as of December 31st of the admission year</p>
                  </div>
                </div>
                <div className="criteria-item">
                  <div className="criteria-icon">🌐</div>
                  <div className="criteria-text">
                    <h4>International Students</h4>
                    <p>Valid passport, academic transcripts, and English proficiency test scores required</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="eligibility-image">
              <img src="https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Students" />
            </div>
          </div>
        </div>
      </section>

      <section className="documents">
        <div className="container">
          <h2>Required Documents</h2>
          <div className="documents-grid">
            <div className="document-card">
              <div className="doc-icon">📄</div>
              <h4>Application Form</h4>
              <p>Completed online application with photograph</p>
            </div>
            <div className="document-card">
              <div className="doc-icon">📜</div>
              <h4>Mark Sheets</h4>
              <p>10th and 12th grade certificates and mark sheets</p>
            </div>
            <div className="document-card">
              <div className="doc-icon">🆔</div>
              <h4>Identity Proof</h4>
              <p>Aadhar card, passport, or government-issued ID</p>
            </div>
            <div className="document-card">
              <div className="doc-icon">🏆</div>
              <h4>Entrance Exam Scorecard</h4>
              <p>JEE Main/Advanced or equivalent exam scorecard</p>
            </div>
            <div className="document-card">
              <div className="doc-icon">📸</div>
              <h4>Photographs</h4>
              <p>Recent passport-size photographs (6 copies)</p>
            </div>
            <div className="document-card">
              <div className="doc-icon">📋</div>
              <h4>Category Certificate</h4>
              <p>SC/ST/OBC certificate (if applicable)</p>
            </div>
          </div>
        </div>
      </section>

      <section className="fees">
        <div className="container">
          <h2>Fee Structure 2024-25</h2>
          <div className="fees-grid">
            <div className="fee-card">
              <div className="fee-header">
                <h3>Tuition Fee</h3>
              </div>
              <div className="fee-amount">₹1,50,000</div>
              <div className="fee-period">Per Year</div>
              <ul className="fee-includes">
                <li>Academic instruction</li>
                <li>Laboratory access</li>
                <li>Library facilities</li>
                <li>Sports facilities</li>
              </ul>
            </div>
            <div className="fee-card featured">
              <div className="popular-badge">Most Popular</div>
              <div className="fee-header">
                <h3>Full Package</h3>
              </div>
              <div className="fee-amount">₹2,25,000</div>
              <div className="fee-period">Per Year</div>
              <ul className="fee-includes">
                <li>Everything in Tuition</li>
                <li>Hostel accommodation</li>
                <li>Meal plan (3 meals/day)</li>
                <li>Transportation</li>
              </ul>
            </div>
            <div className="fee-card">
              <div className="fee-header">
                <h3>Hostel Only</h3>
              </div>
              <div className="fee-amount">₹75,000</div>
              <div className="fee-period">Per Year</div>
              <ul className="fee-includes">
                <li>Shared accommodation</li>
                <li>Meal plan included</li>
                <li>24/7 security</li>
                <li>Wi-Fi connectivity</li>
              </ul>
            </div>
          </div>
          <div className="fee-note">
            <p><strong>Note:</strong> Fee structure is subject to change. Scholarships and financial aid available for eligible students.</p>
          </div>
        </div>
      </section>

      <section className="scholarships">
        <div className="container">
          <h2>Scholarships & Financial Aid</h2>
          <div className="scholarships-grid">
            <div className="scholarship-card">
              <h4>Merit Scholarship</h4>
              <p className="scholarship-value">Up to 100% Tuition Fee</p>
              <p>For students with outstanding academic performance in entrance exams</p>
            </div>
            <div className="scholarship-card">
              <h4>Need-Based Aid</h4>
              <p className="scholarship-value">Up to 50% Tuition Fee</p>
              <p>For students from economically disadvantaged backgrounds</p>
            </div>
            <div className="scholarship-card">
              <h4>Sports Scholarship</h4>
              <p className="scholarship-value">Up to 75% Tuition Fee</p>
              <p>For state and national level sports achievers</p>
            </div>
            <div className="scholarship-card">
              <h4>Women in Engineering</h4>
              <p className="scholarship-value">Up to 30% Tuition Fee</p>
              <p>Encouraging female students to pursue engineering careers</p>
            </div>
          </div>
        </div>
      </section>

      <section className="important-dates">
        <div className="container">
          <h2>Important Dates</h2>
          <div className="dates-timeline">
            <div className="date-item">
              <div className="date-box">
                <div className="date-day">15</div>
                <div className="date-month">Dec</div>
              </div>
              <div className="date-details">
                <h4>Application Opens</h4>
                <p>Start filling your application form online</p>
              </div>
            </div>
            <div className="date-item">
              <div className="date-box">
                <div className="date-day">15</div>
                <div className="date-month">Mar</div>
              </div>
              <div className="date-details">
                <h4>Application Deadline</h4>
                <p>Last date to submit your application</p>
              </div>
            </div>
            <div className="date-item">
              <div className="date-box">
                <div className="date-day">20</div>
                <div className="date-month">Apr</div>
              </div>
              <div className="date-details">
                <h4>Entrance Exam</h4>
                <p>Written test and interview</p>
              </div>
            </div>
            <div className="date-item">
              <div className="date-box">
                <div className="date-day">15</div>
                <div className="date-month">May</div>
              </div>
              <div className="date-details">
                <h4>Results Announced</h4>
                <p>Admission offers sent to selected candidates</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="admission-cta">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Apply?</h2>
            <p>Start your application today and take the first step towards your engineering career</p>
            <button className="apply-now-btn">Apply Now</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Admissions;
