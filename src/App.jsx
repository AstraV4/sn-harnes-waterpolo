import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Matches from './components/Matches'
import { Club, Teams } from './components/Club'
import Gallery from './components/Gallery'
import Join from './components/Join'
import Footer from './components/Footer'
import { Ambient, Marquee, ScrollProgress } from './components/Flow'
import Spotlight from './components/Spotlight'

export default function App() {
  return (
    <>
      <Ambient />
      <Spotlight />
      <ScrollProgress />
      <Header />
      <main id="contenu">
        <Hero />
        <Stats />
        <Marquee />
        <Club />
        <Teams />
        <Matches />
        <Gallery />
        <Join />
      </main>
      <Footer />
    </>
  )
}
