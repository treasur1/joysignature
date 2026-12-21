import {ArrowUpRight} from 'lucide-react';
import {SERVICES, type ServiceId} from '../data/studio';

interface ServicesSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  return (
    <section id="services" className="scroll-mt-16 bg-[#faf8f7] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#8e2349] sm:text-[13px]">
              Signature Services
            </p>
            <h2 className="font-display mt-2 text-[clamp(2rem,4vw,2.85rem)] font-semibold leading-[1.08] text-[#1c191a]">
              Thoughtful craft for nails and lashes
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[#5a5255]">
            Final rates depend on length, design detail, and studio vs. travel location.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex h-full flex-col justify-between rounded-2xl border border-[#e8e0e3] bg-white p-6 transition-colors duration-150 hover:border-[#d3bac3] sm:p-7"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#f0e9ec] pb-4">
                  <span className="font-display tabular-nums text-lg font-medium text-[#8e2349]">
                    {service.number}.
                  </span>
                  <span className="tabular-nums text-sm font-semibold text-[#1c191a]">
                    {service.pricePlaceholder}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-[1.65rem] font-semibold leading-[1.15] text-[#1c191a]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-[1.65] text-[#5a5255]">
                  {service.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#f3edf0] pt-4 text-[13px] text-[#3d3639]">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 rounded-full bg-[#bf3667]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {service.note && (
                  <p className="mt-4 text-xs italic leading-relaxed text-[#6f6468]">
                    {service.note}
                  </p>
                )}
              </div>

              <div className="mt-7 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  className="inline-flex min-h-[44px] w-full items-center justify-between border-t border-[#e8e0e3] pt-4 text-sm font-semibold text-[#8e2349] transition-colors duration-150 hover:text-[#bf3667]"
                >
                  <span>Book This</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
