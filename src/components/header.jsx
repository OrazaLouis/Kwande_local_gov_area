function Header() {
  return (
    <>
      <section className="welcome-to-kwande">
        <div className="welcome-container">
          <h1 className="welcome">Welcome to Kwande</h1>
          <h1 className="welcome">Our Home. Our Heritage. Our Pride. Our Future.</h1>
          <p className="culture">A land of rich culture, great people, abundant
            opportunities and limitless possibilities.<br />Together,
            we are building a peaceful,
            united and properous Kwande for generations to come</p>
        </div>
      </section>

      <div className="hero" id="home">
        <div>
          <p className="hero-description">Welcome to the official citizen portal of Kwande Local Government Council. Access indigene certificate verification, track rural infrastructure projects, view open council tenders, and connect directly with Adikpo Secretariat.</p>
          <div className="btn-group">
            <a href="#services" className="btn">Apply for Indigene Certificate</a>
            <a href="#wards" className="btn btn-outline">Explore 15 Wards &amp; 16 Districts</a>
          </div>
        </div>

        <div className="chairman-card">
          <img className="chairman-portrait" src="/assets/images/rita.jpeg" alt="Hon. Mrs. Rita Nguungwan Iortsor" />
          <h4>Hon. Mrs. Rita Nguungwan Iortsor</h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>Executive Chairman, Kwande LGA</p>
          <p style={{ fontSize: '0.85rem', fontStyle: 'italic' }}>"Committed to agricultural revitalization, rural road access, peacebuilding, and accountable service delivery from Adikpo to the border communities."</p>
        </div>
      </div>
      <div
        className="secretariate"
        style={{ '--secretariate-image': `url("${process.env.PUBLIC_URL}/assets/images/kwande%20secretariate.jpeg")` }}
        role="img"
        aria-label="Kwande Local Government Secretariat building"
      ></div>

      <div className="stats">
        <div className="stat-item">
          <h3>15</h3>
          <p>INEC Council Wards</p>
        </div>
        <div className="stat-item">
          <h3>16</h3>
          <p>Traditional Districts</p>
        </div>
        <div className="stat-item">
          <h3>4</h3>
          <p>Major Clans</p>
        </div>
        <div className="stat-item">
          <h3>1976</h3>
          <p>Year Established</p>
        </div>
      </div>

      <section id="wards">
        <div className="section-header">
          <h3>Administrative Structure: 15 Wards &amp; 16 Districts</h3>
          <p className="historic">Organized across Kwande's four historic clans—Nanev, Ikyurav-Ya, Turan, and Shangev-Ya.</p>
        </div>

        <div className="grid-2 clan-grid">

          <div className="card clan-card">
            <span className="clan-badge">NANEV CLAN</span>
            <h4>Adikpo &amp; Nanev Axis</h4>
            <ul className="ward-list">
              <li><strong>Adikpo Township Ward</strong> <span>District: Nanev (HQ)</span></li>
              <li><strong>Usar Ward</strong> <span>District: Nanev</span></li>
              <li><strong>Mbayoo Ward</strong> <span>District: Nanev</span></li>
              <li><strong>Mbagba / Mbaikyan Ward</strong> <span>District: Nanev</span></li>
            </ul>
          </div>

          <div className="card clan-card">
            <span className="clan-badge">IKYURAV-YA CLAN</span>
            <h4>Ikyurav-Ya Axis</h4>
            <ul className="ward-list">
              <li><strong>Liev I Ward</strong> <span>District: Ikyurav-Ya</span></li>
              <li><strong>Liev II Ward</strong> <span>District: Ikyurav-Ya</span></li>
              <li><strong>Menev Ward</strong> <span>District: Ikyurav-Ya</span></li>
            </ul>
          </div>

          <div className="card clan-card">
            <span className="clan-badge">TURAN CLAN</span>
            <h4>Turan Axis</h4>
            <ul className="ward-list">
              <li><strong>Kumakwagh</strong> <span>District: Turan</span></li>
              <li><strong>Mbadura</strong> <span>District: Turan</span></li>
              <li><strong>Mbaikyor(Barakur &amp; Mkomon)</strong> <span>District: Turan</span></li>
              <li><strong>Moon</strong> <span>District: Turan</span></li>
              <li><strong>Yaav</strong> <span>District: Turan</span></li>
            </ul>
          </div>

          <div className="card clan-card">
            <span className="clan-badge"> SHANGEV YA</span>
            <h4>Shangev ya Axis</h4>
            <ul className="ward-list">
              <li><strong>Mbaketsa</strong> <span>District: Shangev ya</span></li>
              <li><strong>Tondov I</strong> <span>District: Shangev ya</span></li>
              <li><strong>Tondov II</strong> <span>District: Shangev ya</span></li>


            </ul>

          </div>
        </div>
      </section>

      <section>
        <div>
         <p> Kwande LGA’s tourist sites are more than just destinations—they’re a journey
          through the heart of Benue and Nigeria’s heritage.
          kwande LGA: A place where every corner tells a story and every sight captivates.
          From stunning natural wonders to rich cultural landmarks,
          this region offers an unforgettable journey for adventure, relaxation,
          and a deep dive into history. Explore Kwande LGA and let its beauty and heritage inspire you.</p>
        </div>
      </section>

      <section
        className="contact-section"
        style={{ '--contact-image': `url("${process.env.PUBLIC_URL}/assets/images/hill.jpeg")` }}
        id="contact"
      >
        <div className="contact-card">
          <div className="contact-heading">
            <p className="contact-eyebrow">KWANDE LOCAL GOVERNMENT</p>
            <h3>Report an Issue</h3>
            <p>Submit a complaint or concern to the council. Choose Contact the Council to open the form.</p>
          </div>
          <div className="contact-actions">
            <a className="btn btn-outline" href="#home">Back to Home</a>
            <details className="contact-details">
              <summary className="btn">Contact the Council</summary>
              <div className="contact-form-panel">
                <div className="contact-form-intro">
                  <h4>Get in touch with us</h4>
                  <p>Contact Kwande Local Government Council at the Adikpo Secretariat. Fill in the form and the council can follow up with you.</p>
                </div>
                <form className="contact-form">
                  <div className="contact-field">
                    <label htmlFor="contact-name">Full name</label>
                    <input type="text" id="contact-name" name="name" autoComplete="name" placeholder="Your full name" required />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-phone">Phone number</label>
                    <input type="tel" id="contact-phone" name="phone" autoComplete="tel" placeholder="Your phone number" required />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-email">Email address</label>
                    <input type="email" id="contact-email" name="email" autoComplete="email" placeholder="you@example.com" />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-subject">Subject</label>
                    <select id="contact-subject" name="subject" defaultValue="" required>
                      <option value="" disabled>Select a subject</option>
                      <option value="complaint">Complaint or report an issue</option>
                      <option value="council-enquiry">Council enquiry</option>
                      <option value="information">Request for information</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="contact-field contact-field-wide">
                    <label htmlFor="contact-message">Your message</label>
                    <textarea id="contact-message" name="message" rows="5" placeholder="How can the council help you?" required></textarea>
                  </div>
                  <button className="btn contact-submit" type="button" disabled aria-describedby="contact-delivery-note">Send message</button>
                </form>
              </div>
            </details>
          </div>
        </div>
      </section>
    </>
  )
}

export default Header;