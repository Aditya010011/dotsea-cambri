import { useState } from 'react'
import './Newsletter.css'

function Newsletter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Subscribing email:', email)
    // Add newsletter subscription logic here
  }

  return (
    <section className="newsletter-section">
      <div className="newsletter-container">
        <div className="newsletter-card">
          <div className="newsletter-content">
            <h2 className="newsletter-title">Stay Informed:</h2>
            <h3 className="newsletter-subtitle">Subscribe to Our Newsletter</h3>
            <p className="newsletter-description">
              Get the latest updates, tips, and resources delivered straight to your inbox.
            </p>
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Enter your email ID"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="newsletter-input"
                required
              />
              <button type="submit" className="newsletter-submit-btn">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Newsletter

