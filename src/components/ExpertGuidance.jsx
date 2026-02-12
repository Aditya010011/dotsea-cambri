import './ExpertGuidance.css'
import { useEffect, useState } from 'react'

function ExpertGuidance() {
  const [showCTA, setShowCTA] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const section = document.querySelector('.expert-guidance')
      if (section) {
        const rect = section.getBoundingClientRect()
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0
        setShowCTA(isVisible)
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Check initial state

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  const steps = [
    {
      id: 1,
      icon: '📊',
      title: 'Discover',
      description: 'Explore what to study, identify the best countries, and understand the costs. Use our tools to match...',
      iconBg: '#E8D9FF'
    },
    {
      id: 2,
      icon: '🎯',
      title: 'Targeting',
      description: 'Narrow down to specific colleges and courses, assess your chances, and plan how to get there...',
      iconBg: '#E8D9FF'
    },
    {
      id: 3,
      icon: '➡️',
      title: 'Preparing',
      description: 'Explore what to study, identify the best countries, and understand the costs. Use our tools to match...',
      iconBg: '#E8D9FF'
    },
    {
      id: 4,
      icon: '💳',
      title: 'Financial Analysis',
      description: 'Bridge the cost gap with financial planning. Explore scholarships, loans, and other...',
      iconBg: '#E8D9FF'
    },
    {
      id: 5,
      icon: '📝',
      title: 'Applications',
      description: 'Explore what to study, identify the best countries, and understand the costs. Use our tools to match...',
      iconBg: '#E8D9FF'
    },
    {
      id: 6,
      icon: '🔗',
      title: 'Integration',
      description: 'Explore what to study, identify the best countries, and understand the costs. Use our tools to match...',
      iconBg: '#E8D9FF'
    },
    {
      id: 7,
      icon: '📚',
      title: 'Skill Development',
      description: 'Explore what to study, identify the best countries, and understand the costs. Use our tools to match...',
      iconBg: '#E8D9FF'
    },
    {
      id: 8,
      icon: '⚡',
      title: 'Job Offer',
      description: 'Explore what to study, identify the best countries, and understand the costs. Use our tools to match...',
      iconBg: '#E8D9FF'
    }
  ]

  return (
    <section className="expert-guidance">
      <div className="expert-guidance-container">
        <div>
          <div className="guidance-header">
            <h2 className="guidance-title">
              Expert Guidance at Every Step of <br />
              <span className="guidance-highlight">Your Journey</span>
            </h2>
            <p className="guidance-description">
              We guide you through every step of your study abroad journey, ensuring
              informed decisions and academic success.
            </p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => (
              <div key={step.id} className="step-card">
                <div className="step-icon" style={{ backgroundColor: step.iconBg }}>
                  {step.icon}
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
                <a href="#" className="step-link">
                  Know More <span className="arrow">→</span>
                </a>
              </div>
            ))}
          </div>

          <div className={`guidance-cta ${showCTA ? 'visible' : ''}`}>
            <p className="guidance-cta-text">
              We guide you through every step of your study abroad journey,
              ensuring informed decisions and academic success.
            </p>
            <button className="guidance-cta-button">
              Start your journey today
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExpertGuidance

