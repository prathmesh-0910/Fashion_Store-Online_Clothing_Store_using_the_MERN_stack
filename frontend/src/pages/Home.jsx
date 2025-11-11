import React from 'react'
import Hero from '../components/Hero'
import OurPolicy from '../components/OurPolicy'
import NewsletterBox from '../components/NewsletterBox'
import CardShowcase from "../components/CardShowcase.jsx";
import ProductTabs from "../components/ProductTabs.jsx";

const Home = () => {
  return (
    <div>
      <Hero />
      <CardShowcase />
      {/*<LatestCollection/>*/}
      {/*<BestSeller/>*/}
        <ProductTabs />
        <OurPolicy/>
      <NewsletterBox/>
    </div>
  )
}

export default Home
