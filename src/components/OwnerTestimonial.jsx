import './OwnerTestimonial.css'

function OwnerTestimonial() {
  return (
    <section className="owner-testimonial">
      <div className="owner-testimonial-container">
        <div className="testimonial-card">
          <div className="testimonial-image">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop" 
              alt="Students collaborating" 
            />
            <div className="decorative-shape decorative-shape-1"></div>
            <div className="decorative-shape decorative-shape-2"></div>
          </div>
          
          <div className="testimonial-content">
            <div className="quote-mark">"</div>
            <h2 className="testimonial-text">
              As an engineering college owner, guiding my students toward higher education opportunities abroad with the expert support of Cambri.
            </h2>
            <button className="contact-button">Contact Us</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OwnerTestimonial

