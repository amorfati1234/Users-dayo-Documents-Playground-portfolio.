import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-black bg-white">
      <nav className="mx-auto flex h-16 w-full max-w-4xl items-center justify-between px-6">
        <span className="text-base font-semibold">Dayo Lukan</span>
        <div className="flex items-center text-sm">
          <Link href="/" className="transition-colors duration-200 hover:text-accent">
            Home
          </Link>
          <span className="mx-3">|</span>
          <Link href="/about" className="transition-colors duration-200 hover:text-accent">
            About
          </Link>
          <span className="mx-3">|</span>
          <Link
            href="/projects"
            className="transition-colors duration-200 hover:text-accent"
          >
            Projects
          </Link>
        </div>
      </nav>
    </header>
  );
}
