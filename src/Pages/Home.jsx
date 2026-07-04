import React from 'react'
import Hero from '../Components/Hero'
import Content from '../Components/Content'
import Blogs from '../Components/Blogs'
import Testinomiles from '../Components/Testinomiles'
import Counter from '../Components/Counter'
import Static from '../Components/Static'

function Home() {
  return (
    <div>
        <Hero/>
        <Content/>
        <Counter/>
        <Blogs/>
        <Testinomiles/>
        <Static/>
    </div>
  )
}

export default Home
