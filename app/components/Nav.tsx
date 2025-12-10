import Link from "next/link";

export default function Nav(){
    return <nav className="h-[90px] flex items-center justify-around w-screen bg-[#0B1014] border-b border-[#BBD3EB] fixed z-2">
        <img src="/logo.png" className="h-[100px]" alt="logo" />
        <div className="flex items-center justify-center gap-8">
            <Link className="text-[#FFF0DE] font-semibold text-xl" href="/">Accueil</Link>
            <Link className="text-[#FFF0DE] font-semibold text-xl" href="#competence">Mes competences</Link>
            <Link className="text-[#FFF0DE] font-semibold text-xl" href="#projets">Mes projets</Link>
            <Link className="text-[#FFF0DE] font-semibold text-xl" href="/contact">Me contacter</Link>
        </div>
    </nav>
}