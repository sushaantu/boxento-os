import Hero from './components/Hero'
import Narrative from './components/Narrative'
import SpatialView from './components/SpatialView'
import Examples from './components/Examples'
import InteractiveDemo from './components/InteractiveDemo'
import Principles from './components/Principles'
import Footer from './components/Footer'

export default function App() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Narrative />
      <SpatialView />
      <Examples />
      <InteractiveDemo />
      <Principles />
      <Footer />
    </main>
  )
}
