import {STUDIO_CONTACT} from '../data/studio.js';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#e8e0e3] bg-[#faf8f7] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <a
            href="#top"
            className="font-display text-xl font-semibold tracking-tight text-[#1c191a]"
          >
            {STUDIO_CONTACT.brandName}
          </a>
          <p className="mt-1 text-xs text-[#6f6468]">
            {STUDIO_CONTACT.city}
            <span aria-hidden="true" className="mx-2 text-[#c2b5ba]">
              ·
            </span>
            Studio &amp; travel appointments
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#5a5255]">
          <a
            href={STUDIO_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-[#8e2349]"
          >
            Instagram ({STUDIO_CONTACT.instagramHandle})
          </a>
          <a
            href={`https://wa.me/${STUDIO_CONTACT.whatsappNumberRaw}`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-[#8e2349]"
          >
            WhatsApp
          </a>
          <a
            href={STUDIO_CONTACT.phoneHref}
            className="transition-colors duration-150 hover:text-[#8e2349]"
          >
            Call
          </a>
          <span className="text-[#8a7f83]">© {year}</span>
        </div>
      </div>
    </footer>
  );
}
