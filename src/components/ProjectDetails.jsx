import { motion } from 'motion/react'

import React from 'react'



const ProjectDetails = ({ title, descreption, subDescription, image, tags, href, closeProject }) => {

    return (
        <div className=' fixed inset-0 z-50 flex items-center justify-center w-full h-full overflow-hidden backdrop-blur-sm'>
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative max-w-2xl border shadow-sm rounded bg-linear-to-l form-midnight to-navy border-white/10">
                <button onClick={closeProject} className='absolute p-2 rounded-sm top-5 right-5 bg-midnight hover:bg-gray-500'>
                    <img src="assets/close.svg" alt="CLOSE BTN" className='w-6 h-6' />
                </button>
                <img src={image} alt={title} className='w-full rounded-t-2xl' />
                <div className='p-5'>
                    <h5 className='mb-2 text-2xl font-bold text-white'>{title}</h5>
                    <p className=' mb-3 font-normal text-neutral-400'>{descreption}</p>
                    {subDescription.map((subDec, index) => (
                        <p className='mb-3 font-normal text-neutral-400'>{subDec}</p>
                    ))}
                    <div className="flex items-center justify-between mt-4">

                        <div className="flex gap-2">
                            {tags.map((tag) => (
                                <img key={tag.id} src={tag.path} alt={tag.name} className="rounded-lg size-10 hover-animation" />
                            ))}
                        </div>
                        <a href={href} className="inline-flex items-center gap-2 font-medium hover-animation cursor-pointer">View Live <img src="assets/arrow-up.svg" alt="arrow" className="size-4" /></a>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

export default ProjectDetails