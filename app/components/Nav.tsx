import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import AboutCard from "./AboutCard";

export default function Nav() {
  return (
    <nav className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
      <Link href="/" className="font-serif text-xl italic">Articles</Link>
      <div className="flex items-center gap-4 font-serif text-xl italic sm:gap-6">
        <Link href="/art">Art</Link>
        <a href="https://github.com/Saloni1707" target="_blank" rel="noreferrer">GitHub</a>
        <AboutCard />
        <ThemeToggle />
      </div>
    </nav>
  );
}
