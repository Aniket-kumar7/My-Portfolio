 import React from 'react'
  import Navbar from './section/Navbar'
  import Hero from './section/Hero'
  import About from './section/About'
  import Project from './section/Project'
  import Experiences from "./section/Experiences"
 
 const App = () => {
   return (
     <div className='container mx-auto max-w-7xl'>
      <Navbar/>
      <Hero />
      <About/>
      <Project />
      <Experiences/>
      <section className='w-full h-screen'></section>
      {/* <Contact /> */}
      {/* <Footer /> */}
     </div>
   )
 }
 
 export default App