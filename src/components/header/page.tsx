import Image from "next/image";
import InfoBusLogo from "@/assets/images/LogoInfoBus.png";
import Link from "next/link";

export default function Header() {
  return (
    <header className="flex flex-row justify-between px-16 h-16 bg-white">
      {/* Logo → Home */}
      <Link href="/" className="flex items-center">
        <Image
          src={InfoBusLogo}
          alt="Logo InfoBus"
          width={60}
          height={60}
          className="object-cover"
        />
      </Link>

      {/* Navegação */}
      <nav className="flex gap-6 items-center">
        <Link href="/" className="font-medium hover:text-[#1D4FC5] transition">
         Home
        </Link>
        
        <Link href="/mapas" className="font-medium hover:text-[#1D4FC5] transition">
          Mapas
        </Link>

        <Link href="/linhas" className="font-medium hover:text-[#1D4FC5] transition">
          Linhas
        </Link>

        <Link href="/sobre" className="font-medium hover:text-[#1D4FC5] transition">
          Sobre
        </Link>
      </nav>
    </header>
  );
}
