function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-about">
          <h4>KWANDE LOCAL<br />GOVERNMENT<br />AREA</h4>
          <p>Official Government<br />Website</p>
          <p>Serving the people of<br />Kwande, Benue State,<br />Nigeria.</p>
        </div>

        <div className="footer-contact">
          <h4>Contact Secretariat</h4>
          <p>
            Adikpo Council Secretariat<br />
            Adikpo, Kwande LGA<br />
            Benue State, Nigeria<br />
            Official phone and email
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#home">About Kwande</a>
            <a href="#wards">Wards &amp; Districts</a>
            <a href="#news">News &amp; Updates</a>
            <a href="#contact">Report an Issue</a>
          </nav>
        </div>

        <div className="footer-government">
          <h4>Government</h4>
          <nav className="footer-nav" aria-label="Government navigation">
            <a href="#past-chairmen">Leadership</a>
            <a href="#services">Citizen E-Services</a>
            <a href="#tenders">Tenders &amp; Projects</a>
            <a href="#public-information">Public Information</a>
          </nav>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; 2026 Kwande Local Government Area. All rights reserved.<br />
          Designed and maintained for Kwande LGA.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
