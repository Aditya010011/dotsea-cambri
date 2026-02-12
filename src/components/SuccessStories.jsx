import { useState } from 'react'
import './SuccessStories.css'

function SuccessStories() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const stories = [
    {
      id: 1,
      name: 'Cynthia Harvey',
      degree: 'MBA at Harvard University',
      image: '/student1.jpg',
      testimonial: "Thanks to CambriVerse, I was able to navigate the complex application process with ease. Their personalized support and expert guidance helped me secure a place at my dream university. I couldn't have done it without them!",
      isVideo: true
    },
    {
      id: 2,
      name: 'Jean Mills',
      degree: 'Masters at Stanford University',
      image: '/student2.jpg',
      testimonial: "Thanks to CambriVerse, I was able to navigate the complex application process with ease. Their personalized support and expert guidance helped me secure a place at my dream university. I couldn't have done it without them!",
      isVideo: false
    },
    {
      id: 3,
      name: 'Joe White',
      degree: 'Masters at MIT',
      image: '/student3.jpg',
      testimonial: "CambriVerse provided me with all the tools and advice I needed to apply to top universities abroad. Their step-by-step guidance made the entire process smooth, and I'm thrilled to be starting my journey at the University of Melbourne",
      isVideo: false
    },
    {
      id: 4,
      name: 'Jean Mills',
      degree: 'Masters at Stanford University',
      image: '/student4.jpg',
      testimonial: "Thanks to CambriVerse, I was able to navigate the complex application process with ease. Their personalized support and expert guidance helped me secure a place at my dream university. I couldn't have done it without them!",
      isVideo: false
    }
  ]

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? stories.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === stories.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className="success-stories">
      <div className="success-stories-container">
        <div className="stories-header">
          <div className="header-content">
            <h2 className="stories-title">
              Inspiring Success Stories from Our <br />
              <span className="stories-highlight">Students' Journeys</span>
            </h2>
            <p className="stories-description">
              Explore why studying or working abroad is a transformative experience. Discover 
              the limitless opportunities that international exposure can bring to your education, 
              career, and personal growth.
            </p>
          </div>
          <div className="header-avatars">
            <div className="avatar-circle pink"></div>
            <div className="avatar-circle green"></div>
            <div className="avatar-circle purple"></div>
            <img src="/avatar1.jpg" alt="Student" className="avatar-img avatar-1" />
            <img src="/avatar2.jpg" alt="Student" className="avatar-img avatar-2" />
            <img src="/avatar3.jpg" alt="Student" className="avatar-img avatar-3" />
          </div>
        </div>

        <div className="stories-carousel">
          <div className="carousel-track" style={{ transform: `translateX(-${currentIndex * 25}%)` }}>
            {stories.map((story, index) => (
              <div key={story.id} className={`story-card ${index === 0 ? 'featured' : ''}`}>
                {index === 0 && story.isVideo ? (
                  <div className="story-video">
                    <img src={story.image} alt={story.name} className="video-thumbnail" />
                    <button className="play-button">▶</button>
                    <div className="video-info">
                      <img src={story.image} alt={story.name} className="student-avatar" />
                      <div className="student-details">
                        <h4>{story.name}</h4>
                        <p>{story.degree}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="story-content">
                    <p className="story-text">{story.testimonial}</p>
                    <div className="story-author">
                      <img src={story.image} alt={story.name} className="author-avatar" />
                      <div className="author-info">
                        <h4>{story.name}</h4>
                        <p>{story.degree}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="carousel-controls">
          <button className="control-btn prev" onClick={handlePrev}>←</button>
          <button className="control-btn next" onClick={handleNext}>→</button>
        </div>
      </div>
    </section>
  )
}

export default SuccessStories

