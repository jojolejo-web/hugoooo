"use client"
import { FaDiscord, FaInstagram, FaLinkedin } from "react-icons/fa";
import { motion } from "motion/react"

export default function Hero() {
  return (
    <section className="flex  justify-between h-screen border border-[#BBD3EB40] bg-[linear-gradient(110deg,#11191F,#0B1014)] py-52 px-24 pl-52">
      <div className="flex flex-col items-start justify-center gap-24">
        <div className="flex flex-col gap-4">
          <h1 className="text-[#fff0DE] [text-shadow:0_0_5px_rgba(255,240,222,0.25)]  text-7xl tracking-[5px] font-bold leading-[90px]">
            <span className="block">HUGO</span>
            <span className="block">MALFATTI</span>
          </h1>

          <h2 className="text-[#fff0DE] [text-shadow:0_0_5px_rgba(255,240,222,0.25)] text-xl tracking-[2px] font-semibold">
            WEB DESIGNER - WEB DEVELOPER
          </h2>
        </div>

        <motion.button  
        whileTap={{scale:0.95}}
        className="text-[#EE690B] transition delay-30 hover:cursor-pointer hover:text-white hover:bg-[#EE690B] text-2xl tracking-[2px] font-bold border-2 border-[#EE690B] bg-transparent shadow-[0_0_4px_0_#EE690B] rounded-xl px-8 py-4">
          ME CONTACTER
        </motion.button>
      </div>
      <div className="flex gap-18 items-end">
        <img src="hugo.png" className="h-[507px] w-[466px] object-cover object-top border-t border-b rounded-4xl border-[#BBD3EB]" alt="" />
        <div className="flex flex-col items-center gap-6 ">
            <div className="h-[84px] w-0.5 bg-[#EE690B] shadow-[0_0_5px_0_#EE690B]"></div>
            <span className="border-[0.5px] border-[#bbd3eb] rounded-full p-3 " ><FaLinkedin size={22} color="white" /></span>
            <span className="border-[0.5px] border-[#bbd3eb] rounded-full p-3 " ><FaDiscord size={22} color="white"/></span>
            <span className="border-[0.5px] border-[#bbd3eb] rounded-full p-3 " ><FaInstagram size={22} color="white"/> </span>
            
        </div>
      </div>
      
    </section>
  );
}
