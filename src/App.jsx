import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import Products from './components/Products'
import FeatureSection from './components/FeatureSection'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <HeroSection/>
      <Products/>
      <FeatureSection title="Why Choose Us?" description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam cupiditate possimus quibusdam." cta="Learn more" image="/assets/first-feature.png"/>
      <FeatureSection title="Shop by Category" description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam cupiditate possimus quibusdam." cta="Browse categories" image="/assets/second.png" className="flex-row-reverse"/>
      <FeatureSection title="Trending Right Now" description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam cupiditate possimus quibusdam." cta="View best deals" image="/assets/third.png"/>
      <FeatureSection title="Limited Time Deals" description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam cupiditate possimus quibusdam." cta="View best selers" image="/assets/four.png" className="flex-row-reverse"/>
      <Footer/>
    </>
  )
}

export default App
