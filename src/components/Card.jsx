import {motion} from 'motion/react'

const Card = ({style,text,image,containerRef}) => {
  return image && !text ? (
    <motion.img 
    src={image} alt=""
    className="absolute w-15 cursor-grab"
     style={style}
     whileHover={{scale:1.05}}
     drag
     dragConstraints={containerRef}
     dragElastic={0.8}
    />
  ) : ( 
     <motion.div 
     className="absolute px-1 py-4 text-xl text-center
     rounded-full ring ring-gray-500 font-extralight
      bg-storm w-48 cursor-grab" 
      style={style}
      whileHover={{scale:1.05}}
      drag
     dragElastic={0.8}
      dragConstraints={containerRef}
     >
      {text}
     
     </motion.div>
  )
}

export default Card