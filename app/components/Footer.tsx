import { FaDiscord, FaInstagram, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-[#0b1014] flex flex-col items-center gap-8 px-24 pb-10">
      <img src="/logo.png" className="h-[100px]" alt="logo" />
      <div className="flex  items-center gap-6 ">
        <span className="border-[0.5px] border-[#bbd3eb] rounded-full p-3 shadow-[0_0_5px_0_#bbd3eb]">
          <FaLinkedin size={22} color="white" />
        </span>
        <span className="border-[0.5px] border-[#bbd3eb] rounded-full p-3 shadow-[0_0_5px_0_#bbd3eb]">
          <FaDiscord size={22} color="white" />
        </span>
        <span className="border-[0.5px] border-[#bbd3eb] rounded-full p-3 shadow-[0_0_5px_0_#bbd3eb]">
          <FaInstagram size={22} color="white" />{" "}
        </span>
      </div>
      <div className="flex gap-8">
        <Link className="text-[#FFF0DE] font-semibold text-xl" href="c">
          Accueil
        </Link>
        <Link className="text-[#FFF0DE] font-semibold text-xl" href="c">
          Mes competences
        </Link>
        <Link className="text-[#FFF0DE] font-semibold text-xl" href="c">
          Mes projets
        </Link>
        <Link className="text-[#FFF0DE] font-semibold text-xl" href="c">
          Me contacter
        </Link>
      </div>
      <div className="w-full bg-[#BBD3EB] h-0.5 shadow-[0_0_5px_0_#bbd3eb]"></div>
      <div className="flex justify-between w-full">
        <p className="text-white font-normal tracking-[2px]">
          © 2025 Hugo Malfatti. Tous droits réservés
        </p>
        <div className="flex gap-4">
          <Link href="d" className="text-white underline tracking-[2px]">
            Politique de Confidentialité
          </Link>
          <Link href="d" className="text-white underline tracking-[2px]">
            Conditions de Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
