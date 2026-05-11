import { useState } from "react"
import ProjectDetails from "./ProjectDetails"
const Project = ({title,description,subDescription, href, image,tags,setpreview}) => {
  const [isHidden, setisHidden] = useState(false)
  return (
    <>
    <div className='flex-wrap items-center justify-between py-10 space-y-14 sm:flex sm:space-y-0'
    onMouseEnter={()=>setpreview(image)}
    onMouseLeave={()=>setpreview(null)}>
    <div>
      <p className="text-2xl">{title}</p>
      <div className="flex gap-5 mt-2 text-sand">
         {tags.map((tags)=>(
          <span key={tags.id} className="text-sm bg-neutral-800 px-2 py-1 rounded-md">{tags.name}</span>
         ))}
      </div>
      </div>
      <button onClick={()=>setisHidden(true)} className="flex items-center gap-1 cursor-pointer hover-animation">View Project
      <img src="assets/arrow-right.svg" alt="arrow img" />
      </button>
    
    </div>
        <div className='bg-linear-to-t from-transparent via-neutral-700 to-transparent mt-12 h-px w-full'/>
       {isHidden && (<ProjectDetails
        image={image}
        title={title}
        description={description}
        subDescription={subDescription}
        tags={tags}
        href={href}
        closeProject={() => setisHidden(false)}
        />)}
</>
  )
}

export default Project