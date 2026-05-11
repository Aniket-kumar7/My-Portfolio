import { useRef } from 'react'
import Card from '../components/Card'
import { Globe } from '../components/globe'
import CopyEmailButton from '../components/CopyEmailButton'
import { Frameworks } from '../components/Frameworks'

const About = () => {
  const grid2ContainerRef = useRef()
  return (
    <section className="c-space section-spacing">
      <h2 className="text-heading">About me</h2>
      <div className="grid grid-cols-1 gap-4
         md:grid-cols-6 md:auto-rows-[18rem] mt-12 ">
        {/* Grid 1 */}
        <div className="flex items-end grid-default-color grid-1">
          <img src="assets/coding-pov.png" alt="" className='absolute scale-[1.75] -right-20 -top-4 md:scale-[3] md:nset-y-10 lg:scale-[2.5]' />
          <div className="z-10">
            <p className='headtext'>Hi,I'm Aniket Kumar</p>
            <p className='subtext'>over the past 2 years i dveloped my frontend and backend dec skills to deliver dynamic and software and web applications </p>
          </div>
        </div>
        <div className="absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 sm:h-1/3 bg-linear-to-t from-indigo"></div>
        {/* Grid 2 */}
        <div className="grid-default-color grid-2">
          <div
            ref={grid2ContainerRef}
            className="flex justify-center items-center w-full h-full text-gray-500">
            <p className="flex items-end text-5xl text-gray-500">CODE IS CRAFT</p>
            <Card
              text="GRAPS" style={{ rotate: "-55deg", left: "0%", top: "50%" }}
              containerRef={grid2ContainerRef}
            />
            <Card
              containerRef={grid2ContainerRef}
              text="SOLID DESIGN" style={{ rotate: "35deg", left: "60%", top: "70%" }} />
            <Card
              containerRef={grid2ContainerRef}
              text="PATTERN DESIGN" style={{ rotate: "-20deg", top: "40%", left: "70%" }} />
            <Card
              containerRef={grid2ContainerRef}
              text="Design PRINCIPAL" style={{ rotate: "35deg", top: "20%", left: "52%" }} />
            <Card
              containerRef={grid2ContainerRef}
              image="assets/logos/java.svg" style={{ rotate: "65deg", top: "10%", left: "32%" }} />
            <Card
              containerRef={grid2ContainerRef}
              image="assets/logos/tailwindcss.svg" style={{ rotate: "5deg", top: "40%", left: "52%" }} />
            <Card
              containerRef={grid2ContainerRef}
              image="assets/logos/reactjs.svg" style={{ rotate: "-35deg", top: "40%", left: "84%" }} />
            <Card
              containerRef={grid2ContainerRef}
              image="assets/logos/javascript.svg" style={{ rotate: "35deg", top: "50%", left: "2%" }} />
            <Card
              containerRef={grid2ContainerRef}
              image="assets/logos/figma.svg" style={{ rotate: "-35deg", top: "10%", left: "2%" }} />
             <Card
              containerRef={grid2ContainerRef}
              image="assets/logos/git.svg" style={{ top: "50%", left: "32%" }} />
              <Card
              containerRef={grid2ContainerRef}
              image="assets/logos/mongodb.svg" style={{ rotate: "-65deg", top: "70%", left: "42%" }} />
              


          </div>
        </div>
        {/* Grid 3 */}
        <div className="grid-black-color grid-3">

          <div className="z-10 w-[50%]">
            <p className='headtext text-white'>Time Zone</p>
            <p className='subtext'>I'm based in India, and open to remote work worldwide</p>
          </div>
          <figure className='absolute left-[30%] top-[10%]'>
            <Globe />
          </figure>

        </div>
        {/* Grid 4 */}
        <div className="grid-special-color grid-4">
          <div className='flex flex-col items-center justify-center gap-4 size-full'>
            <p className="text-center headtext">Do you want to start a project together?</p>
            <CopyEmailButton />

          </div>
        </div>
        {/* Grid 5 */}

        <div className="grid-default-color grid-5">
          <div className="z-10 w-[50%]">
            <p className="headtext">Tech Stack</p>
            <p className="subtext"> I specialize in a variety of languages, frameworks, and tools that allow me to build robust and scalable applications</p>
          </div>
          <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
            <Frameworks />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About