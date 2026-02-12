import { useRef } from 'react'
import './ExploreSection.css'

function ExploreSection() {
  const universitiesScrollRef = useRef(null)
  const programsScrollRef = useRef(null)

  const countries = [
    { name: 'UK', flag: '🇬🇧', description: 'Leading in STEM and Business...' },
    { name: 'USA', flag: '🇺🇸', description: 'Affordable education with PR opportu...' },
    { name: 'Ireland', flag: '🇮🇪', description: 'Great for outdoor enthusiasts...' },
    { name: 'Canada', flag: '🇨🇦', description: 'Leading in STEM and Business programs' },
    { name: 'Germany', flag: '🇩🇪', description: 'Leading in STEM and Business programs' },
    { name: 'Dubai', flag: '🇦🇪', description: 'Affordable education with PR opport...' },
    { name: 'Europe', flag: '🇪🇺', description: 'Leading in STEM and Business programs' },
    { name: 'Netherlands', flag: '🇳🇱', description: 'Leading in STEM and Business programs' },
    { name: 'Canada', flag: '🇨🇦', description: 'Leading in STEM and Business programs' },
    { name: 'Germany', flag: '🇩🇪', description: 'Leading in STEM and Business programs' },
    { name: 'UK', flag: '🇬🇧', description: 'Leading in STEM and Business...' },
    { name: 'USA', flag: '🇺🇸', description: 'Affordable education with PR opportu...' }
  ]

  const universities = [
    {
      id: 1,
      name: 'University of St Andrews',
      location: 'Manchester, United Kingdom',
      flag: '🇬🇧',
      minIELTS: '6.5',
      minRequired: '6',
      maxIELTS: '1G',
      maxRequired: '32'
    },
    {
      id: 2,
      name: 'University of St Andrews',
      location: 'Manchester, United Kingdom',
      flag: '🇬🇧',
      minIELTS: '6.5',
      minRequired: '6',
      maxIELTS: '1G',
      maxRequired: '32'
    },
    {
      id: 3,
      name: 'University of St Andrews',
      location: 'Manchester, United Kingdom',
      flag: '🇬🇧',
      minIELTS: '6.5',
      minRequired: '6',
      maxIELTS: '1G',
      maxRequired: '32'
    },
    {
      id: 4,
      name: 'University of St Andrews',
      location: 'Manchester, United Kingdom',
      flag: '🇬🇧',
      minIELTS: '6.5',
      minRequired: '6',
      maxIELTS: '1G',
      maxRequired: '32'
    },
    {
      id: 5,
      name: 'University of St Andrews',
      location: 'Manchester, United Kingdom',
      flag: '🇬🇧',
      minIELTS: '6.5',
      minRequired: '6',
      maxIELTS: '1G',
      maxRequired: '32'
    },
    {
      id: 6,
      name: 'University of St Andrews',
      location: 'Manchester, United Kingdom',
      flag: '🇬🇧',
      minIELTS: '6.5',
      minRequired: '6',
      maxIELTS: '1G',
      maxRequired: '32'
    }
  ]

  const programs = [
    {
      id: 1,
      title: 'Data Science & Artificial Intelligence',
      description: 'Data Science & Artificial Intelligence (AI) is one of the most sought-after fields in technology and education today.'
    },
    {
      id: 2,
      title: 'International Business Management',
      description: 'Data Science & Artificial Intelligence (AI) is one of the most sought-after fields in technology and education today.'
    },
    {
      id: 3,
      title: 'Biomedical Engineering',
      description: 'Data Science & Artificial Intelligence (AI) is one of the most sought-after fields in technology and education today.'
    },
    {
      id: 4,
      title: 'Data Science & Artificial Intelligence',
      description: 'Data Science & Artificial Intelligence (AI) is one of the most sought-after fields in technology and education today.'
    },
    {
      id: 5,
      title: 'International Business Management',
      description: 'Data Science & Artificial Intelligence (AI) is one of the most sought-after fields in technology and education today.'
    },
    {
      id: 6,
      title: 'Biomedical Engineering',
      description: 'Data Science & Artificial Intelligence (AI) is one of the most sought-after fields in technology and education today.'
    }
  ]

  const scroll = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = 400
      const newScrollPosition = direction === 'left' 
        ? ref.current.scrollLeft - scrollAmount
        : ref.current.scrollLeft + scrollAmount
      
      ref.current.scrollTo({
        left: newScrollPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section className="explore-section">
      <div className="explore-container">
        <div className="explore-header">
          <div>
            <h2 className="explore-title">
              Explore Top <span className="highlight">Universities &<br />Trending Programs</span>
            </h2>
            <p className="explore-description">
              Discover institutions offering courses tailored to your<br />
              interests and career goals.
            </p>
          </div>
          <button className="view-all-universities-btn">View all Universities</button>
        </div>

        <div className="explore-content">
          <aside className="countries-sidebar">
            <h3 className="sidebar-title">Top Countries</h3>
            <ul className="countries-list">
              {countries.map((country, index) => (
                <li key={index} className="country-item">
                  <span className="country-flag">{country.flag}</span>
                  <div className="country-info">
                    <strong className="country-name">{country.name}</strong>
                    <p className="country-description">{country.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>

          <div className="explore-main">
            {/* Top Universities Section */}
            <div className="section-block">
              <div className="section-header">
                <div className="section-title-wrapper">
                  <h3 className="section-title">Top Universities</h3>
                  <span className="badge">703</span>
                </div>
                <div className="scroll-arrows">
                  <button onClick={() => scroll(universitiesScrollRef, 'left')} className="scroll-arrow">←</button>
                  <button onClick={() => scroll(universitiesScrollRef, 'right')} className="scroll-arrow">→</button>
                </div>
              </div>
              
              <div className="cards-scroll-container" ref={universitiesScrollRef}>
                <div className="cards-wrapper">
                  {universities.map((uni) => (
                    <div key={uni.id} className="university-card-item">
                      <div className="uni-header">
                        <span className="uni-flag">{uni.flag}</span>
                        <div>
                          <h4 className="uni-name">{uni.name}</h4>
                          <p className="uni-location">{uni.location}</p>
                        </div>
                      </div>
                      <div className="uni-stats">
                        <div className="stat-group">
                          <div className="stat">
                            <span className="stat-label">Minimum IELTS Required:</span>
                            <span className="stat-value">{uni.minRequired}</span>
                          </div>
                          <div className="stat">
                            <span className="stat-label">Minimum {uni.minIELTS} Required:</span>
                            <span className="stat-value">{uni.maxRequired}</span>
                          </div>
                        </div>
                      </div>
                      <a href="#" className="learn-more-link">Learn More →</a>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Trending Programs Section */}
            <div className="section-block">
              <div className="section-header">
                <div className="section-title-wrapper">
                  <h3 className="section-title">Trending Programs</h3>
                  <span className="badge purple">50,000</span>
                </div>
                <div className="scroll-arrows">
                  <button onClick={() => scroll(programsScrollRef, 'left')} className="scroll-arrow">←</button>
                  <button onClick={() => scroll(programsScrollRef, 'right')} className="scroll-arrow">→</button>
                </div>
              </div>

              <div className="cards-scroll-container" ref={programsScrollRef}>
                <div className="cards-wrapper">
                  {programs.map((program) => (
                    <div key={program.id} className="program-card-item">
                      <h4 className="program-title">{program.title}</h4>
                      <p className="program-description">{program.description}</p>
                      <a href="#" className="learn-more-link">Learn More →</a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Still Undecided CTA Banner */}
        <div className="undecided-cta-banner">
          <div className="undecided-content">
            <div className="undecided-image">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=400&fit=crop"
                alt="Students with backpacks"
              />
            </div>
            <div className="undecided-text">
              <h3 className="undecided-title">Still undecided?</h3>
              <p className="undecided-description">
                Use our free matching tool to find the best<br />
                university and program for you!
              </p>
              <button className="get-started-btn">Get Started</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExploreSection

