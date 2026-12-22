import {STUDIO_CONTACT} from '../data/studio.js';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-16 bg-[#faf8f7] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#8e2349] sm:text-[13px]">
              About {STUDIO_CONTACT.brandName}
            </p>
            <h2 className="font-display mt-2 text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.08] text-[#1c191a]">
              Calm, detail-focused beauty care across Lagos
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="max-w-2xl text-[15px] leading-[1.75] text-[#453d40] sm:text-base">
              Based in Lagos, Joy Signature is trusted by a growing community of{' '}
              <span className="font-semibold text-[#1c191a]">2,050+ Instagram followers</span>{' '}
              for clean prep, durable nail extensions, restorative manicures and pedicures,
              and flattering eyelash styling. Every set is tailored to your natural nail
              health and personal style — whether you visit our Lagos studio or book a
              travel appointment right to your home or event venue.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#e8e0e3] pt-7 sm:grid-cols-3">
              <div>
                <p className="font-display tabular-nums text-2xl font-semibold text-[#1c191a]">
                  2,050+
                </p>
                <p className="mt-1 text-sm text-[#5a5255]">
                  Community on {STUDIO_CONTACT.instagramHandle}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#1c191a]">
                  Studio Visits
                </p>
                <p className="mt-1 text-sm text-[#5a5255]">
                  Calm Lagos setup by appointment
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#1c191a]">
                  Travel Ready
                </p>
                <p className="mt-1 text-sm text-[#5a5255]">
                  Home service &amp; event bookings
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
