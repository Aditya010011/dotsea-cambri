import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import KeyBenefits from './components/KeyBenefits'
import GuidanceSection from './components/GuidanceSection'
import SuccessStories from './components/SuccessStories'
import CTASection from './components/CTASection'
import ExpertGuidance from './components/ExpertGuidance'
import OwnerTestimonial from './components/OwnerTestimonial'
import BlogSection from './components/BlogSection'
import UniversityPartners from './components/UniversityPartners'
import ExploreSection from './components/ExploreSection'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <GuidanceSection />
      <KeyBenefits />
      <SuccessStories />
      <CTASection />
      <ExpertGuidance />
      <OwnerTestimonial />
      <BlogSection />
      <UniversityPartners />
      <ExploreSection />
      <Newsletter />
      <Footer />
    </div>
  )
}

export default App

