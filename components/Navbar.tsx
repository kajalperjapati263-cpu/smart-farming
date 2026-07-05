import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="bg-emerald-700 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        
        <div className="flex items-center space-x-2">
          <span className="text-2xl">🌱</span>
          <span className="font-bold text-xl tracking-wide">
            AgriSmart AI
          </span>
        </div>
        <div className="hidden md:flex space-x-8 font-medium">
  <Link href="/" className="text-lime-300 border-b-2 border-lime-300 pb-1">
    Home
  </Link>

  <Link href="/dashboard" className="hover:text-lime-300 transition">
    Dashboard & AI Tools
  </Link>

  <Link href="/marketplace" className="hover:text-lime-300 transition">
    Marketplace
  </Link>
</div>

        <div>
          <select className="bg-emerald-800 text-white text-sm rounded border border-emerald-600 px-2 py-1 focus:outline-none">
            <option>🌐 English</option>
            <option>Hindi (हिन्दी)</option>
            <option>Spanish (Español)</option>
          </select>
        </div>

      </div>
    </nav>
  );
}