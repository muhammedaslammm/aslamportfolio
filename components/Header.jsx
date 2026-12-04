import Link from "next/link";
import { profile } from "@/data/profile";
export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-page/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-[calc(100%-36px)] max-w-[1160px] items-center justify-between gap-5 md:h-[76px] md:w-[calc(100%-72px)]">
        <Link href="/" className="text-2xl font-extrabold">
          M A
        </Link>
        <nav
          aria-label="Main navigation"
          className="flex gap-4 text-[13px] text-muted md:gap-7 md:text-sm"
        >
          <Link className="hover:text-white" href="/#projects">
            Work
          </Link>
          <Link className="hover:text-white" href="/#about">
            About
          </Link>
          <Link className="hover:text-white" href="/#contact">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
