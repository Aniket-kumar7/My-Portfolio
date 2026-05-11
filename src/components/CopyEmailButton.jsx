import { motion } from 'motion/react'
import React, { useState } from 'react'
import { AnimatePresence } from 'motion/react'

const CopyEmailButton = () => {
    const [copied, setcopied] = useState(false)
    const Email = "abhianiketkumar77@gmail.com"
    const handleCopyEmail = () => {
        navigator.clipboard.writeText(Email)
        setcopied(true)
        setTimeout(() => setcopied(false), 2000)
    }
    return <motion.button className='relative px-1 py-4 text-sm text-center rounded-full font-extralight bg-primary w-48 cursor-pointer overflow-hidden'
        onClick={handleCopyEmail}
    >
        <AnimatePresence mode='wait'>
        {copied ? <motion.p
        key="copied"
            className='flex items-center justify-center gap-2'
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 , ease: "easeInOut" }}>
            <img className="w-5" src="assets/copy-done.svg" alt="" />
            Email has copied
        </motion.p>
            :
            <motion.p
            key='copy'
                className='flex justify-center items-center gap-2'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1}}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
             >
                <img src="assets/copy.svg" alt="copy icon" className='w-5' />
                Copy Email Address
            </motion.p>}
            </AnimatePresence>
    </motion.button>
}

export default CopyEmailButton