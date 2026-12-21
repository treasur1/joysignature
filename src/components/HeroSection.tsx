import {ArrowDownRight} from 'lucide-react';
import {HERO_MEDIA, STUDIO_CONTACT, TRUST_ITEMS} from '../data/studio';
import {OptimizedImage} from './OptimizedImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({onBookClick}: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-[#e8e0e3] bg-[#faf8f7]">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6 lg:py-4">
            <p className="mb-4 text-xs font-medium tracking-wide text-[#8e2349] sm:text-[13px]">
              <span>Lagos, Nigeria</span>
              <span aria-hidden="true" className="mx-2 text-[#b9abb0]">
                ·
              </span>
              <span>{STUDIO_CONTACT.instagramHandle}</span>
            </p>

            <h1 className="font-display max-w-xl text-[clamp(2.55rem,6vw,4.35rem)] font-semibold leading-[1.03] tracking-[-0.02em] text-[#1c191a]">
              Lagos Nail Artist and Lash Expert
            </h1>

            <p className="mt-5 max-w-lg text-[15px] leading-[1.65] text-[#5a5255] sm:text-base">
              Professional manicures, pedicures, custom nail art, and eyelash
              extensions. Studio and travel appointments available.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[48px] w-full items-center justify-center whitespace-nowrap rounded-lg bg-[#bf3667] px-7 py-3 text-sm font-medium text-white transition-all duration-150 hover:bg-[#a02a54] active:scale-[0.98] sm:w-auto"
              >
                Book Appointment
              </button>
              <a
                href="#portfolio"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#d7cdd0] bg-white px-6 py-3 text-sm font-medium text-[#1c191a] transition-colors duration-150 hover:border-[#bf3667]/50 hover:text-[#8e2349] sm:w-auto"
              >
                <span>View Portfolio</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-6 text-xs text-[#6e6468]">
              Accepting studio bookings in Lagos and mobile home-service visits by appointment.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full overflow-hidden rounded-2xl bg-[#efe8ea]">
              <div className="aspect-[4/5] w-full sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[480px]">
                <OptimizedImage
                  webpSrc={HERO_MEDIA.webpSrc}
                  jpgSrc={HERO_MEDIA.jpgSrc}
                  alt={HERO_MEDIA.alt}
                  fallbackLabel={HERO_MEDIA.label}
                  eager
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1c191a]/70 via-[#1c191a]/25 to-transparent px-4 pb-4 pt-12 sm:px-6 sm:pb-5">
                <p className="text-xs font-medium tracking-wide text-white/95 sm:text-[13px]">
                  {HERO_MEDIA.label}
                  <span aria-hidden="true" className="mx-2 text-white/60">
                    ·
                  </span>
                  <span className="text-white/85">Acrylic &amp; Pearl Finish</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#e8e0e3] pt-7 sm:mt-12 sm:grid-cols-4 sm:gap-8">
          {TRUST_ITEMS.map((item) => (
            <div key={item.value} className="min-w-0">
              <p className="font-display tabular-nums text-[1.5rem] font-semibold leading-tight text-[#1c191a] sm:text-[1.75rem]">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-snug text-[#5a5255] sm:text-[13px]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
