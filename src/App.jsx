import About from './components/About.jsx'
import Begin from './components/Begin.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Centres from './components/sections/Centres.jsx'
import Courses from './components/sections/Courses.jsx'
import Faq from './components/sections/Faq.jsx'
import Footer from './components/sections/Footer.jsx'
import Hostel from './components/sections/Hostel.jsx'
import Testimonials from './components/sections/Testimonials.jsx'
import Timeline from './components/Timeline.jsx'

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-cream font-sans text-ink">
      <Header />
      <Hero />
      <Timeline />
      <About />
      <Begin />
      <Hostel />
      <Centres />
      <Courses />
      <Testimonials />
      <Faq />
      <Footer />
    </div>
  )
}

export default App
