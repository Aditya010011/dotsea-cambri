import { useState, useRef } from 'react'
import './BlogSection.css'

function BlogSection() {
  const [activeTab, setActiveTab] = useState('student')
  const scrollContainerRef = useRef(null)

  const studentBlogs = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
      title: 'Top 5 Tips for Writing a Winning Statement of Purpose',
      description: 'Learn how to craft a compelling Statement of Purpose that highlights your strengths and increases your.',
      author: {
        name: 'Olivia Rhye',
        avatar: 'https://i.pravatar.cc/150?img=1',
        date: '20 Jan 2022'
      }
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      title: 'How to Choose the Perfect University Abroad',
      description: 'Discover key factors to consider when selecting the best university to match your goals and aspirations.',
      author: {
        name: 'Jean Mills',
        avatar: 'https://i.pravatar.cc/150?img=5',
        date: '20 Jan 2022'
      }
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=600&fit=crop',
      title: 'How to Choose the Perfect University Abroad',
      description: 'Explore a comprehensive guide to finding and applying for scholarships that can make your study abroad drea..',
      author: {
        name: 'Jean Mills',
        avatar: 'https://i.pravatar.cc/150?img=5',
        date: '20 Jan 2022'
      }
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
      title: 'The Future of Corporate Learning : Watch in 2022',
      description: 'Discover emerging trends in corporate learning and how businesses can adapt to the future. This blog.',
      author: {
        name: 'Jean Mills',
        avatar: 'https://i.pravatar.cc/150?img=5',
        date: '20 Jan 2022'
      }
    }
  ]

  const parentBlogs = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1491975474562-1f4e30bc9468?w=800&h=600&fit=crop',
      title: 'A Parent\'s Guide to Study Abroad',
      description: 'Everything parents need to know about supporting their children through the study abroad journey.',
      author: {
        name: 'Sarah Johnson',
        avatar: 'https://i.pravatar.cc/150?img=10',
        date: '15 Jan 2022'
      }
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
      title: 'Financial Planning for International Education',
      description: 'Learn about budgeting, scholarships, and financial aid options for studying abroad.',
      author: {
        name: 'Michael Brown',
        avatar: 'https://i.pravatar.cc/150?img=12',
        date: '18 Jan 2022'
      }
    }
  ]

  const blogs = activeTab === 'student' ? studentBlogs : parentBlogs

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400
      const newScrollPosition = direction === 'left' 
        ? scrollContainerRef.current.scrollLeft - scrollAmount
        : scrollContainerRef.current.scrollLeft + scrollAmount
      
      scrollContainerRef.current.scrollTo({
        left: newScrollPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section className="blog-section">
      <div className="blog-container">
        <div className="blog-header">
          <div className="blog-header-content">
            <h2 className="blog-title">
              CambriVerse Student Blogs:<br />
              <span className="blog-subtitle">Insights & Inspiration</span>
            </h2>
            <p className="blog-description">
              Dive into expert tips, success stories, and resources to guide your study abroad journey
            </p>
          </div>
          
          <div className="blog-nav-arrows">
            <button className="nav-arrow" onClick={() => scroll('left')} aria-label="Previous">
              ←
            </button>
            <button className="nav-arrow" onClick={() => scroll('right')} aria-label="Next">
              →
            </button>
          </div>
        </div>

        <div className="blog-tabs">
          <button 
            className={`blog-tab ${activeTab === 'student' ? 'active' : ''}`}
            onClick={() => setActiveTab('student')}
          >
            Student Blogs
          </button>
          <button 
            className={`blog-tab ${activeTab === 'parent' ? 'active' : ''}`}
            onClick={() => setActiveTab('parent')}
          >
            Parent Blogs
          </button>
        </div>

        <div className="blog-cards-wrapper" ref={scrollContainerRef}>
          <div className="blog-cards">
            {blogs.map((blog) => (
              <div key={blog.id} className="blog-card">
                <div className="blog-image">
                  <img src={blog.image} alt={blog.title} />
                </div>
                <div className="blog-content">
                  <h3 className="blog-card-title">{blog.title}</h3>
                  <p className="blog-card-description">{blog.description}</p>
                  <div className="blog-footer">
                    <div className="blog-author">
                      <img src={blog.author.avatar} alt={blog.author.name} className="author-avatar" />
                      <div className="author-info">
                        <p className="author-name">{blog.author.name}</p>
                        <p className="author-date">{blog.author.date}</p>
                      </div>
                    </div>
                    <a href="#" className="read-more">
                      Read More →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default BlogSection

