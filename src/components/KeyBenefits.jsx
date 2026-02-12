import './KeyBenefits.css'

function KeyBenefits() {
  const benefits = [
    {
      id: 1,
      icon: '🎓',
      title: 'Quality Education',
      description: 'Access to top-ranking universities and courses.',
      bgColor: '#E8D9FF'
    },
    {
      id: 2,
      icon: '🌍',
      title: 'Cultural Diversity',
      description: 'Experience living in a multicultural environment.',
      bgColor: '#D4F4DD'
    },
    {
      id: 3,
      icon: '🌐',
      title: 'Global Networking',
      description: 'Build international connections for future growth.',
      bgColor: '#FFE4E9'
    },
    {
      id: 4,
      icon: '💼',
      title: 'Global Networking',
      description: 'Stand out in the job market with global skills.',
      bgColor: '#D4EFFF'
    }
  ]

  return (
    <section className="key-benefits">
      <div className="key-benefits-container">
        <h2 className="key-benefits-heading">Top Reasons to Choose Abroad</h2>
        <h3 className="key-benefits-title">Key Benefits</h3>
        <p className="key-benefits-description">
          Explore why studying or working abroad is a transformative experience. Discover the limitless 
          opportunities that international exposure can bring to your education, career, and personal growth.
        </p>

        <div className="benefits-grid">
          {benefits.map((benefit) => (
            <div 
              key={benefit.id} 
              className="benefit-card"
              style={{ backgroundColor: benefit.bgColor }}
            >
              <div className="benefit-icon">{benefit.icon}</div>
              <h4 className="benefit-title">{benefit.title}</h4>
              <p className="benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default KeyBenefits

