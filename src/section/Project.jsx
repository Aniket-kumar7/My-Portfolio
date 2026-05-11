import {myProjects} from "../constants"
import Project from "../components/project"
import { motion, useMotionValue, useSpring } from "motion/react"
import { useState } from "react";

const project = () => {
  const x=useMotionValue(0);
  const y=useMotionValue(0);
  const springX= useSpring(x,{damping:50, stiffness:50});
  const springY= useSpring(y,{damping:50, stiffness:40});
  const handleMouse=(event)=>{
    const rect= event.currentTarget.getBoundingClientRect();
    x.set(event.clientX + 20);
    y.set(event.clientY + 20);
  }
  const [preview, setpreview] = useState(null)

  return (
    <section onMouseMove={handleMouse} className='relative c-space section-spacing'>
        <h2 className="text-heading">My Selected Projects</h2>
        <div className='bg-linear-to-t from-transparent via-neutral-700 to-transparent mt-12 h-px w-full'/>
        {myProjects.map((project)=>(<Project key={project.id} setpreview={setpreview} {...project}/>))}
       {preview && (<motion.img className="fixed top-0 left-0 z-50 object-cover h-56
         rounded-lg shadow-lg pointer-events-none w-80"
         src={preview}
         style={{x:springX,y:springY}}/>)}
    </section>

  )
}

export default project