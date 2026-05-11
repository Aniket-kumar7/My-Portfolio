import React, { useState } from "react";
import navData from "../data/navData";
import { motion } from "motion/react"
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navlist = () => (
    <ul className="nav-ul">
      {navData.map((item) => (
        <li key={item.id} className="nav-li">
          <NavLink
            to={item.path}
            className="nav-link" >
            {item.name}
          </NavLink>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="fixed z-50 inset-x-0 w-full  backdrop-blur-lg bg-primary/40">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center h-full md:h-16 justify-between py-2 sm:py-0">
          <a
            href="/"
            className="text-xl font-bold transition-colors text-neutral-400 hover:text-white"
          >
            ANIKET
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="sm:hidden flex cursor-pointer items-center justify-center p-2 rounded-md text-neutral-400 hover:text-white
            focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
          >
            <img
              src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"}
              alt="menu"
              className="w-6 h-6"
            />
          </button>

          <nav className="hidden sm:flex">{navlist()}</nav>
        </div>
      </div>
      {isOpen&&(
      <motion.div 
      initial={{opacity:0,x:-10}}
      animate={{opacity:1,x:0}}
      style={{maxHeight:"100vh"}}
      transition={{duration:1}}
      className="block over-flow-hidden text-center sm:hidden">
        <nav className="pb-5">
          {navlist()}
        </nav>
      </motion.div>)}
    </div>
  );
};

export default Navbar;
