function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <div className="footer-brand">
            <img src="/assets/icons/kwande%20icon.jpeg" alt="Kwande Local Government Area logo" />
            <h4>KWANDE LOCAL GOVERNMENT AREA</h4>
          </div>
          <p>Official Government Website</p>
          <p>The Official website of Kwande Local Government Area, Benue State, Nigeria.</p>
          <a href="#number">090xxxxxx</a>
          <li><a href="#email">Emailxxxxxxxx</a></li>
        </div>

        <div>
          <h4>Contact the Secretariat</h4>
          <p>
            Adikpo Council Secretariat<br />
            Adikpo, Kwande LGA<br />
            Benue State, Nigeria
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#wards">Wards &amp; Districts</a>
            <a href="#services">Citizen E-Services</a>
            <a href="#tenders">Tenders &amp; Projects</a>
          </nav>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Kwande Local Government Area. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
