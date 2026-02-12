import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* Left Section - Text Content */}
        <div className="hero-left">
          <h1 className="hero-title">
            Welcome to <span className="hero-highlight">Cambriverse</span> your gateway to global education.
          </h1>
          <p className="hero-description">
            CambriVerse simplifies your study abroad dreams with expert tools, support, and guidance from exploration to your first job.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-outline">
              <span className="icon">🎓</span> Find Your University
            </button>
            <button className="btn btn-primary">Start Your Journey</button>
          </div>
          <p className="hero-subtext">
            Explore student journeys, their aspirations, challenges, and achievements.
          </p>
          <a href="#" className="hero-link">See the journey</a>
        </div>

        {/* Right Section - Image Collage */}
        <div className="hero-right">
          <img src="/hero.png" alt="CambriVerse Hero" className="hero-image" />
        </div>
      </div>
    </section>
  )
}

export default Hero

