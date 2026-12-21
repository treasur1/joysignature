import {STUDIO_CONTACT} from '../data/studio';

interface HeaderProps {
  onBookClick: () => void;
}

export function Header({onBookClick}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e8e0e3]/90 bg-[#faf8f7]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 md:h-16 lg:px-8">
        <a
          href="#top"
          className="font-display whitespace-nowrap shrink-0 text-[1.45rem] font-semibold tracking-tight text-[#1c191a] sm:text-[1.65rem]"
        >
          {STUDIO_CONTACT.brandName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#5a5255] md:flex"
        >
          <a
            href="#services"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1c191a]"
          >
            Services
          </a>
          <a
            href="#portfolio"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1c191a]"
          >
            Portfolio
          </a>
          <a
            href="#about"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1c191a]"
          >
            About
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1c191a]"
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          onClick={onBookClick}
          className="inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#bf3667] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#a02a54] active:scale-[0.98] sm:min-h-[42px] sm:px-5"
        >
          Book Now
        </button>
      </div>
    </header>
  );
}
