import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import AboutCard from "./AboutCard";

export default function Nav() {
  return (
    <nav className="fixed left-0 right-0 top-0 z-50 flex items-center justify-center gap-4 px-4 py-4 sm:justify-between sm:px-8 sm:py-5">
      <Link href="/" className="font-serif text-base italic sm:text-xl">Articles</Link>
      <div className="flex items-center gap-3 font-serif text-base italic md:gap-5 md:text-lg">
        <Link href="/art">Art</Link>
        <AboutCard />
        <a href="https://github.com/Saloni1707" target="_blank" rel="noreferrer">GitHub</a>
        <ThemeToggle />
      </div>
    </nav>
  );
}
