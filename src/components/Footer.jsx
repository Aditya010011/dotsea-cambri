import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Contact Section */}
          <div className="footer-column contact-column">
            <h3 className="footer-heading">Contact</h3>
            <div className="contact-info">
              <p className="company-name">Cambri Private Limited</p>
              <p className="company-address">
                Suite #302, 4th Floor, Green Domain Layout,<br />
                7th Cross Kundanahalli Main Road,<br />
                Bangalore - 560 048,<br />
                Karnataka, India
              </p>
              <div className="contact-links">
                <a href="mailto:Support@cambri.ai" className="contact-link">
                  <span className="contact-icon">✉</span>
                  Support@cambri.ai
                </a>
                <a href="tel:+917599839722" className="contact-link">
                  <span className="contact-icon">📞</span>
                  +91 75999 83722, +1 (571) 699-6186
                </a>
              </div>
            </div>
          </div>

          {/* About Us Section */}
          <div className="footer-column">
            <h3 className="footer-heading">About Us</h3>
            <ul className="footer-links">
              <li><a href="/who-we-are">Who we are</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>
          </div>

          {/* Services Section */}
          <div className="footer-column">
            <h3 className="footer-heading">Services</h3>
            <ul className="footer-links">
              <li><a href="/discover">Discover</a></li>
              <li><a href="/target">Target</a></li>
              <li><a href="/preparation">Preparation</a></li>
              <li><a href="/financial-analysis">Financial analysis</a></li>
              <li><a href="/applications">Applications</a></li>
              <li><a href="/admission">Admission</a></li>
              <li><a href="/job-opening">Job Opening</a></li>
              <li><a href="/job-offer">Job Offer</a></li>
            </ul>
          </div>

          {/* Resources Section */}
          <div className="footer-column">
            <h3 className="footer-heading">Resources</h3>
            <ul className="footer-links">
              <li><a href="/blog">Blog</a></li>
              <li><a href="/events">events</a></li>
            </ul>
          </div>

          {/* For Students Section */}
          <div className="footer-column">
            <h3 className="footer-heading">For Students</h3>
            <ul className="footer-links">
              <li><a href="/ielts">IELTS</a></li>
              <li><a href="/sat">SAT</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="footer-legal">
              <a href="/terms">Terms and Conditions</a>
              <span className="separator">|</span>
              <a href="/privacy">Privacy Policy</a>
            </div>
            <div className="footer-copyright">
              2024. Copyright Reserved
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

