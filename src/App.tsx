import Hero from './components/Hero/Hero'
import Invitation from './components/Invitation/Invitation'
import Countdown from './components/Countdown/Countdown'
import Schedule from './components/Schedule/Schedule'
import Locations from './components/Locations/Locations'
import DressCode from './components/DressCode/DressCode'
import RSVP from './components/RSVP/RSVP'
import FinalSection from './components/FinalSection/FinalSection'
import Reveal from './components/Reveal/Reveal'

import './App.css'
import Gifts from './components/Gifts/Gifts'
import './section-colors.css'

function App() {
  return (
    <main className="page">
      <Hero />

      <Reveal>
        <Invitation />
      </Reveal>

      <Reveal>
        <Countdown />
      </Reveal>

      <Reveal>
        <Schedule />
      </Reveal>

      <Reveal>
        <Locations />
      </Reveal>

      <Reveal>
        <DressCode />
      </Reveal>

      <Reveal>
        <Gifts />
      </Reveal>

      <Reveal>
        <RSVP />
      </Reveal>

      <Reveal>
        <FinalSection />
      </Reveal>
    </main>
  )
}

export default App
