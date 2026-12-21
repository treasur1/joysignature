import {ArrowUpRight, Expand} from 'lucide-react';
import {
  HIGHLIGHT_FILTERS,
  LASH_GUIDE_PLACEHOLDERS,
  PORTFOLIO_ITEMS,
  STUDIO_CONTACT,
  type HighlightFilter,
  type PortfolioItem,
  type ServiceId,
} from '../data/studio';
import {OptimizedImage} from './OptimizedImage';

interface PortfolioSectionProps {
  activeFilter: HighlightFilter;
  onFilterChange: (filter: HighlightFilter) => void;
  onOpenLightbox: (item: PortfolioItem, items: PortfolioItem[]) => void;
  onSelectService: (serviceId: ServiceId) => void;
}

export function PortfolioSection({
  activeFilter,
  onFilterChange,
  onOpenLightbox,
  onSelectService,
}: PortfolioSectionProps) {
  const filteredItems =
    activeFilter === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  const isLashesTab = activeFilter === 'Lashes Lovers';

  return (
    <section
      id="portfolio"
      className="scroll-mt-16 border-y border-[#e8e0e3] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#8e2349] sm:text-[13px]">
              <span>Instagram Highlights</span>
              <span aria-hidden="true" className="mx-2 text-[#b9abb0]">
                ·
              </span>
              <span>{STUDIO_CONTACT.instagramHandle}</span>
            </p>
            <h2 className="font-display mt-2 text-[clamp(2rem,4vw,2.85rem)] font-semibold leading-[1.08] text-[#1c191a]">
              Selected sets &amp; lash work
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter portfolio by Instagram highlight"
            className="-mx-4 flex items-center gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {HIGHLIGHT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(filter)}
                  className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#bf3667] text-white'
                      : 'bg-[#f4eff1] text-[#4b4346] hover:bg-[#eadde2] hover:text-[#1c191a]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenLightbox(item, filteredItems)}
              aria-label={`View ${item.title} full size`}
              className={`group flex flex-col text-left focus-visible:outline-offset-4 ${
                isLashesTab ? 'col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                className={`relative w-full overflow-hidden rounded-xl bg-[#f4eff1] sm:rounded-2xl ${
                  isLashesTab ? 'aspect-[4/3]' : 'aspect-[4/5] sm:aspect-[4/3]'
                }`}
              >
                <OptimizedImage
                  webpSrc={item.webpSrc}
                  jpgSrc={item.jpgSrc}
                  alt={item.alt}
                  fallbackLabel={item.title}
                  className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#1c191a]/55 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:right-3 sm:top-3 sm:h-9 sm:w-9"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-2.5 px-0.5 sm:mt-3">
                <h3 className="font-display text-lg font-semibold leading-snug text-[#1c191a] transition-colors duration-150 group-hover:text-[#8e2349] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#5a5255] sm:text-[13px]">
                  {item.category}
                  <span aria-hidden="true" className="mx-1.5 hidden text-[#b9abb0] sm:inline">
                    ·
                  </span>
                  <span className="hidden sm:inline">{item.finishDetail}</span>
                </p>
              </div>
            </button>
          ))}

          {isLashesTab && (
            <div className="col-span-2 flex flex-col justify-between rounded-2xl border border-[#e8e0e3] bg-[#faf8f7] p-6 sm:p-7 lg:col-span-1">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#8e2349]">
                  Lash Menu Placeholder
                </p>
                <h3 className="font-display mt-2 text-2xl font-semibold leading-tight text-[#1c191a]">
                  Choose your preferred lash finish
                </h3>
                <div className="mt-5 divide-y divide-[#e8e0e3]">
                  {LASH_GUIDE_PLACEHOLDERS.map((option) => (
                    <div key={option.name} className="py-3.5 first:pt-0 last:pb-0">
                      <p className="text-sm font-semibold text-[#1c191a]">{option.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#5a5255]">
                        {option.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectService('eyelashes')}
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#bf3667] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#a02a54]"
              >
                <span>Request Lash Appointment</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#efe9ec] pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-[#5a5255]">
            Want to browse more recent sets and reels?
          </p>
          <a
            href={STUDIO_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#8e2349] transition-colors duration-150 hover:text-[#bf3667]"
          >
            <span>See all highlights on {STUDIO_CONTACT.instagramHandle}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
