function ReportIssue() {
  return (
    <main
      className="contact-section"
      style={{ '--contact-image': `url("${process.env.PUBLIC_URL}/assets/images/hill.jpeg")` }}
    >
      <div className="contact-card">
        <div className="contact-heading">
          <p className="contact-eyebrow">KWANDE LOCAL GOVERNMENT</p>
          <h3>Report an Issue</h3>
          <p>Submit a complaint or concern to the council.</p>
        </div>
        <div className="contact-form-panel">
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
      </div>
    </main>
  );
}

export default ReportIssue;
