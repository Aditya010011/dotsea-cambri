import { useState } from 'react'
import './UniversityPartners.css'

function UniversityPartners() {
  const [showAll, setShowAll] = useState(false)

  const universities = [
    {
      id: 1,
      name: 'Massachusetts...(MIT)',
      location: 'Cambridge, United States',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/MIT_logo.svg/200px-MIT_logo.svg.png',
      bgColor: '#FFF'
    },
    {
      id: 2,
      name: 'Imperial College London',
      location: 'London, United Kingdom',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Imperial_College_London_crest.svg/200px-Imperial_College_London_crest.svg.png',
      bgColor: '#0033A0'
    },
    {
      id: 3,
      name: 'University of Oxford',
      location: 'Cambridge, United States',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Oxford-University-Circlet.svg/200px-Oxford-University-Circlet.svg.png',
      bgColor: '#002147'
    },
    {
      id: 4,
      name: 'Harvard University',
      location: 'Cambridge, United States',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Harvard_University_coat_of_arms.svg/200px-Harvard_University_coat_of_arms.svg.png',
      bgColor: '#A41034'
    },
    {
      id: 5,
      name: 'Stanford University',
      location: 'Cambridge, United States',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Seal_of_Leland_Stanford_Junior_University.svg/200px-Seal_of_Leland_Stanford_Junior_University.svg.png',
      bgColor: '#8C1515'
    },
    {
      id: 6,
      name: 'University of Cambridge',
      location: 'Cambridge, United Kingdom',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/University_of_Cambridge_logo.svg/200px-University_of_Cambridge_logo.svg.png',
      bgColor: '#A3C1AD'
    },
    {
      id: 7,
      name: 'California Institute (Caltech)',
      location: 'London, United Kingdom',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Caltech_logo.svg/200px-Caltech_logo.svg.png',
      bgColor: '#FF6C0C'
    },
    {
      id: 8,
      name: 'University of Oxford',
      location: 'Cambridge, United States',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Oxford-University-Circlet.svg/200px-Oxford-University-Circlet.svg.png',
      bgColor: '#003B71'
    },
    {
      id: 9,
      name: 'National University (NUS)',
      location: 'Singapore, Singapore',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/NUS_coat_of_arms.svg/200px-NUS_coat_of_arms.svg.png',
      bgColor: '#003D7C'
    },
    {
      id: 10,
      name: 'UCL',
      location: 'London, United Kingdom',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/UCL_logo.svg/200px-UCL_logo.svg.png',
      bgColor: '#500778'
    }
  ]

  const displayedUniversities = showAll ? universities : universities.slice(0, 10)

  return (
    <section className="university-partners">
      <div className="partners-container">
        <div className="partners-content">
          <div className="decorative-shape"></div>
          
          <div className="partners-header">
            <h2 className="partners-title">
              Our Esteemed University Partners<br />
              <span className="partners-subtitle">Top Institutions</span>
            </h2>
            <p className="partners-description">
              Displaying partnerships with top-ranked universities instills<br />
              confidence in prospective students.
            </p>
          </div>

          <div className="university-grid">
            {displayedUniversities.map((university) => (
              <div key={university.id} className="university-card">
                <div className="university-logo">
                  <img src={university.logo} alt={university.name} />
                </div>
                <div className="university-info">
                  <h3 className="university-name">{university.name}</h3>
                  <p className="university-location">{university.location}</p>
                </div>
              </div>
            ))}
          </div>

          {!showAll && universities.length > 10 && (
            <div className="view-all-container">
              <button className="view-all-btn" onClick={() => setShowAll(true)}>
                View All
              </button>
            </div>
          )}

          <div className="cta-banner">
            <div className="cta-content">
              <p className="cta-text">
                We guide you through every step of your study abroad journey,<br />
                ensuring informed decisions and academic success.
              </p>
              <button className="cta-button">Explore More Universities</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default UniversityPartners

