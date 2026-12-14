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
          <a href="#past-chairmen" className="btn chairman-profile-btn">Read the Chairman's Profile</a>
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
        <div className="administrative-structure">
          <div className="administrative-title">
            <span aria-hidden="true"></span>
            <h4>Administrative Structure of Kwande LGA</h4>
            <span aria-hidden="true"></span>
          </div>

          <div className="administrative-summary">
            15 Political Wards <b>•</b> 16 Districts <b>•</b> 4 Traditional Clans
          </div>

          <div className="clan-layout">
            <article className="administrative-clan">
              <h5>NANEV CLAN</h5>
              <div className="ward-count">4 Wards</div>
              <p className="clan-axis"><span aria-hidden="true"></span> Nanev Axis</p>
              <div className="political-wards">Political Wards</div>
              <ul>
                <li>Adikpo Township Ward</li>
                <li>Usar Ward</li>
                <li>Mbayoo Ward</li>
                <li>Mbagba / Mbaikyan Ward</li>
              </ul>
            </article>

            <article className="administrative-clan">
              <h5>IKYURAV-YA CLAN</h5>
              <div className="ward-count">3 Wards</div>
              <p className="clan-axis"><span aria-hidden="true"></span> Ikyurav-Ya Axis</p>
              <div className="political-wards">Political Wards</div>
              <ul>
                <li>Liev I Ward</li>
                <li>Liev II Ward</li>
                <li>Menev Ward</li>
              </ul>
            </article>

            <article className="administrative-clan">
              <h5>TURAN CLAN</h5>
              <div className="ward-count">5 Wards</div>
              <p className="clan-axis"><span aria-hidden="true"></span> Turan Axis</p>
              <div className="political-wards">Political Wards</div>
              <ul>
                <li>Kumakwagh</li>
                <li>Mbadura</li>
                <li>Mbaikyor</li>
                <li>Moon</li>
                <li>Yaav</li>
              </ul>
            </article>

            <article className="administrative-clan">
              <h5>SHANGEV-YA CLAN</h5>
              <div className="ward-count">3 Wards</div>
              <p className="clan-axis"><span aria-hidden="true"></span> Shangev-Ya Axis</p>
              <div className="political-wards">Political Wards</div>
              <ul>
                <li>Mbaketsa</li>
                <li>Tondov I</li>
                <li>Tondov II</li>
              </ul>
            </article>
          </div>

          <div className="district-panel">
            <h5>The 16 Districts of Kwande LGA</h5>
            <div className="district-grid">
              <ul>
                <li>Adikpo District</li>
                <li>Usar District</li>
                <li>Mbayoo District</li>
                <li>Mbagba District</li>
              </ul>
              <ul>
                <li>Liev I District</li>
                <li>Liev II District</li>
                <li>Menev District</li>
                <li>Kumakwagh District</li>
              </ul>
              <ul>
                <li>Mbadura District</li>
                <li>Mbaikyor District</li>
                <li>Moon District</li>
                <li>Yaav District</li>
              </ul>
              <ul>
                <li>Mbaketsa District</li>
                <li>Tondov I District</li>
                <li>Tondov II District</li>
                <li>Shangev-Ya District</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

    </>
  )
}

export default Header;