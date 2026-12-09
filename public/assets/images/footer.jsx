
function Footer() {
  return (
    <>
      <footer>
        <div className="footer-grid">
          <div>
            <h4>Kwande Local Government</h4>
            <p>Serving the people of Kwande through transparent governance, rural development, and accountable public service.</p>
          </div>

          <div>
            <h4>Contact the Secretariat</h4>
            <p>Adikpo Council Secretariat<br />
              Adikpo, Kwande LGA<br />
              Benue State, Nigeria</p>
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
    </>
  )
}

export default Footer;