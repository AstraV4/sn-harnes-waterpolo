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
import { DEMO_DATA } from './data'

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
      {DEMO_DATA && (
        <p className="glass fixed bottom-3 left-3 z-[45] rounded-full px-3.5 py-2 text-[0.7rem] font-medium text-white/75">
          Maquette · données de démonstration
        </p>
      )}
    </>
  )
}
