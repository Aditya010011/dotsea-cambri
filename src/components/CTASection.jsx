import './CTASection.css'

function CTASection() {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <div className="cta-card">
          <div className="cta-image">
            <img src="/student-cta.jpg" alt="Student with backpack" />
            <div className="cta-decoration"></div>
          </div>
          <div className="cta-content">
            <h2 className="cta-title">
              <span className="cta-question">Ready to embark on your study abroad journey?</span>{' '}
              Book a virtual counseling session with our experts to get started.
            </h2>
            <button className="cta-button">Book a Session now</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTASection

