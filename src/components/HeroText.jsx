import { motion } from "motion/react";
import { FlipWords } from "./FllipWord"


const HeroText = () => {
    const Words = ["Secure", "Modern", "Scalable"];
    const Varients = {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0 }
    }
    return (
        <div className="z-20 mt-20 text-center md:mt-40 md:text-left rounded-3xl bg-clip-text">
            {/* this is desktop view */}
            <div className="flex-col hidden md:flex c-space gap-6">
                <motion.p
                    className="text-4xl font-medium"
                    variants={Varients}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 1 }}
                >
                    Hi, I'm Aniket
                </motion.p>
                <div className="flex flex-col items-start">
                    <motion.p
                        className="text-5xl font-medium text-neutral-300"
                        variants={Varients}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.2 }}
                    >
                        A Developer
                        <br />
                        Dedicated to Crafting
                    </motion.p>
                    <motion.div
                        variants={Varients}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.5 }}
                    >
                        <FlipWords words={Words} duration={3000} className="text-8xl font-black text-white" />
                    </motion.div>
                    <motion.p className="text-4xl font-medium text-neutral-300"
                        variants={Varients}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.8 }}
                    >
                        Web Solutions
                    </motion.p>
                </div>
            </div>
            {/* for mobile view */}
            <div
                className="flex flex-col md:hidden space-y-6 c-space">

                <motion.p
                    className="text-4xl font-medium"
                    variants={Varients}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 1 }}
                >
                    Hi,I'm Aniket
                </motion.p>
                <div className="flex-col">
                    <motion.p
                        className="text-5xl font-black text-neutral-300"
                        variants={Varients}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.2 }}
                    >
                        Building
                    </motion.p>
                    <motion.div
                    variants={Varients}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.5 }}>
                        <FlipWords words={Words} className="text-7xl font-bold text-white" />
                    </motion.div>
                    <motion.p
                        className="text-4xl text-neutral-300 font-black"
                        variants={Varients}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.8 }}
                    >
                        Web Applications
                    </motion.p>
                </div>

            </div>
        </div>
    )
}

export default HeroText