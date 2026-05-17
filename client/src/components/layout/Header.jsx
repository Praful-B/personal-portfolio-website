import { Download } from "lucide-react";

const navLinks = ["Home", "About", "Projects", "Skills", "Contact"];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0a0a0f]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <span className="text-white font-bold text-xl tracking-tight">PB</span>

        <nav className="flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href={"#" + link.toLowerCase()}
              className={`text-sm transition-colors relative ${
                link === "Home"
                  ? "text-violet-400 font-medium after:content-[''] after:absolute after:-bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-violet-400 after:rounded-full"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {link}
            </a>
          ))}
        </nav>

        <button className="flex items-center gap-2 border border-white/20 rounded-lg px-4 py-2 text-sm text-white hover:border-violet-500 hover:text-violet-400 transition-all">
          <Download size={14} />
          Download CV
        </button>
      </div>
    </header>
  );
}
