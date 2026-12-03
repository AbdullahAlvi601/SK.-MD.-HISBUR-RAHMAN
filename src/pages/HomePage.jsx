import CircuitBackground from '../components/CircuitBackground.jsx'
import FeaturedProjects from '../components/FeaturedProjects.jsx'
import HeroSection from '../components/HeroSection.jsx'
import HomeOverviewSections from '../components/HomeOverviewSections.jsx'
import './home-page.css'
import './home-overview.css'
import './phase-four.css'
import './phase-five.css'

export default function HomePage() {
  return (
    <div className="home-page">
      <div className="home-intro-scene" id="home-top">
        <CircuitBackground />
        <HeroSection />
        <FeaturedProjects />
      </div>
      <HomeOverviewSections />
    </div>
  )
}
