import {type FormEvent, useEffect, useState} from 'react';
import {
  CheckCircle2,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {SERVICES, STUDIO_CONTACT, type ServiceId} from '../data/studio';

export type LocationOption = 'Studio' | 'Home Service';

export interface SavedBookingRequest {
  name: string;
  phone: string;
  serviceTitle: string;
  preferredDate: string;
  preferredTime: string;
  locationType: LocationOption;
  referenceLook?: string;
  submittedAt: string;
}

const STORAGE_KEY = 'joy_signature_last_booking_v1';

interface BookingContactSectionProps {
  selectedServiceId: ServiceId;
  onServiceChange: (serviceId: ServiceId) => void;
  referenceLook: string;
  onClearReferenceLook: () => void;
}

function buildWhatsAppUrl(booking: SavedBookingRequest): string {
  const lines = [
    `Hello ${STUDIO_CONTACT.brandName}, I would like to book an appointment:`,
    `• Name: ${booking.name}`,
    `• Phone/WhatsApp: ${booking.phone}`,
    `• Service: ${booking.serviceTitle}`,
    booking.referenceLook ? `• Style Reference: ${booking.referenceLook}` : null,
    `• Preferred Date: ${booking.preferredDate}`,
    `• Preferred Time: ${booking.preferredTime}`,
    `• Location: ${booking.locationType}`,
  ].filter(Boolean);

  return `https://wa.me/${STUDIO_CONTACT.whatsappNumberRaw}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export function BookingContactSection({
  selectedServiceId,
  onServiceChange,
  referenceLook,
  onClearReferenceLook,
}: BookingContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('11:00');
  const [locationType, setLocationType] = useState<LocationOption>('Studio');
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmedBooking, setConfirmedBooking] =
    useState<SavedBookingRequest | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as SavedBookingRequest;
        if (parsed && parsed.name && parsed.serviceTitle) {
          setConfirmedBooking(parsed);
        }
      }
    } catch {
      // Ignore storage access errors in private browsing environments.
    }
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setErrorMessage('Please enter your name so Joy Signature knows who is booking.');
      return;
    }
    if (!trimmedPhone || trimmedPhone.replace(/\D/g, '').length < 7) {
      setErrorMessage('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (!preferredDate) {
      setErrorMessage('Please pick your preferred appointment date.');
      return;
    }

    const serviceObj =
      SERVICES.find((item) => item.id === selectedServiceId) ?? SERVICES[0];

    const record: SavedBookingRequest = {
      name: trimmedName,
      phone: trimmedPhone,
      serviceTitle: serviceObj.title,
      preferredDate,
      preferredTime,
      locationType,
      referenceLook: referenceLook || undefined,
      submittedAt: new Date().toLocaleDateString('en-NG', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setErrorMessage('');
    setConfirmedBooking(record);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Non-blocking storage fallback.
    }
  };

  const handleResetBooking = () => {
    setConfirmedBooking(null);
    setErrorMessage('');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  };

  const defaultWhatsAppHref = `https://wa.me/${STUDIO_CONTACT.whatsappNumberRaw}?text=${encodeURIComponent(
    `Hello ${STUDIO_CONTACT.brandName}, I found you on Instagram (${STUDIO_CONTACT.instagramHandle}) and would like to ask about booking an appointment.`
  )}`;

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <section
      id="book"
      className="scroll-mt-16 border-t border-[#e8e0e3] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div id="contact" className="scroll-mt-20 lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#8e2349] sm:text-[13px]">
              Bookings &amp; Contact
            </p>
            <h2 className="font-display mt-2 text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.08] text-[#1c191a]">
              Reserve your slot in Lagos
            </h2>
            <p className="mt-4 max-w-md text-sm leading-[1.7] text-[#5a5255] sm:text-[15px]">
              Submit the quick request form to preview your appointment details, or reach
              out directly via Instagram, WhatsApp, or phone call.
            </p>

            <div className="mt-8 divide-y divide-[#efe9ec] border-y border-[#efe9ec]">
              <a
                href={STUDIO_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[60px] items-center justify-between gap-4 py-3.5 transition-colors duration-150 hover:text-[#8e2349]"
              >
                <span className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f7ecf0] text-[#8e2349]">
                    <Instagram className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-[#6f6468]">Instagram</span>
                    <span className="block text-sm font-semibold text-[#1c191a]">
                      {STUDIO_CONTACT.instagramHandle}
                    </span>
                  </span>
                </span>
                <span className="text-xs font-medium text-[#8e2349]">Follow</span>
              </a>

              <a
                href={defaultWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[60px] items-center justify-between gap-4 py-3.5 transition-colors duration-150 hover:text-[#8e2349]"
              >
                <span className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f7ecf0] text-[#8e2349]">
                    <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-[#6f6468]">
                      WhatsApp (Placeholder)
                    </span>
                    <span className="tabular-nums block text-sm font-semibold text-[#1c191a]">
                      {STUDIO_CONTACT.phoneDisplay}
                    </span>
                  </span>
                </span>
                <span className="text-xs font-medium text-[#8e2349]">Chat</span>
              </a>

              <a
                href={STUDIO_CONTACT.phoneHref}
                className="flex min-h-[60px] items-center justify-between gap-4 py-3.5 transition-colors duration-150 hover:text-[#8e2349]"
              >
                <span className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f7ecf0] text-[#8e2349]">
                    <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-[#6f6468]">
                      Phone Call (Placeholder)
                    </span>
                    <span className="tabular-nums block text-sm font-semibold text-[#1c191a]">
                      {STUDIO_CONTACT.phoneDisplay}
                    </span>
                  </span>
                </span>
                <span className="text-xs font-medium text-[#8e2349]">Call</span>
              </a>

              <div className="flex items-start gap-3.5 py-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4eff1] text-[#5a5255]">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="text-sm">
                  <p className="font-semibold text-[#1c191a]">{STUDIO_CONTACT.city}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#5a5255]">
                    {STUDIO_CONTACT.addressPlaceholder}
                  </p>
                  <p className="mt-1 text-xs text-[#6f6468]">
                    {STUDIO_CONTACT.hoursPlaceholder}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#e8e0e3] bg-[#faf8f7] p-5 sm:p-8">
              {confirmedBooking ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#8e2349]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#1c191a]">
                        Booking request ready
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#5a5255]">
                        This mockup saves your request locally. Tap below to send the
                        pre-filled message on WhatsApp to confirm your slot.
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-[#e8e0e3] rounded-xl border border-[#e8e0e3] bg-white px-4 py-1 text-sm sm:px-5">
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-[#6f6468]">Name</dt>
                      <dd className="text-right font-medium text-[#1c191a]">
                        {confirmedBooking.name}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-[#6f6468]">Phone / WhatsApp</dt>
                      <dd className="tabular-nums text-right font-medium text-[#1c191a]">
                        {confirmedBooking.phone}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-[#6f6468]">Service</dt>
                      <dd className="text-right font-medium text-[#1c191a]">
                        {confirmedBooking.serviceTitle}
                      </dd>
                    </div>
                    {confirmedBooking.referenceLook && (
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-[#6f6468]">Reference look</dt>
                        <dd className="text-right font-medium text-[#1c191a]">
                          {confirmedBooking.referenceLook}
                        </dd>
                      </div>
                    )}
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-[#6f6468]">Date &amp; time</dt>
                      <dd className="tabular-nums text-right font-medium text-[#1c191a]">
                        {confirmedBooking.preferredDate} at {confirmedBooking.preferredTime}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-[#6f6468]">Location</dt>
                      <dd className="text-right font-medium text-[#1c191a]">
                        {confirmedBooking.locationType}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(confirmedBooking)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#bf3667] px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#a02a54]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleResetBooking}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#d7cdd0] bg-white px-5 py-3 text-sm font-medium text-[#1c191a] transition-colors duration-150 hover:border-[#bf3667]/50"
                    >
                      Edit Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#1c191a]">
                      Request an appointment
                    </h3>
                    <p className="mt-1 text-xs text-[#6f6468]">
                      No online payment required to submit this booking inquiry.
                    </p>
                  </div>

                  {referenceLook && (
                    <div className="flex items-center justify-between gap-3 rounded-lg bg-[#f7ecf0] px-3.5 py-2.5 text-xs text-[#8e2349]">
                      <span>
                        Style reference: <strong className="font-semibold">{referenceLook}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={onClearReferenceLook}
                        aria-label="Remove style reference"
                        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full hover:bg-[#ebd7df]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="mb-1.5 block text-xs font-medium text-[#3b3437]"
                      >
                        Name
                      </label>
                      <input
                        id="booking-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Your full name"
                        className="min-h-[46px] w-full rounded-lg border border-[#dcd2d6] bg-white px-3.5 text-sm text-[#1c191a] placeholder:text-[#968b8f] focus:border-[#bf3667] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="mb-1.5 block text-xs font-medium text-[#3b3437]"
                      >
                        Phone or WhatsApp number
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder="080 0000 0000"
                        className="min-h-[46px] w-full rounded-lg border border-[#dcd2d6] bg-white px-3.5 text-sm text-[#1c191a] placeholder:text-[#968b8f] focus:border-[#bf3667] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="mb-1.5 block text-xs font-medium text-[#3b3437]"
                    >
                      Service
                    </label>
                    <select
                      id="booking-service"
                      name="service"
                      value={selectedServiceId}
                      onChange={(event) => onServiceChange(event.target.value as ServiceId)}
                      className="min-h-[46px] w-full rounded-lg border border-[#dcd2d6] bg-white px-3.5 text-sm text-[#1c191a] focus:border-[#bf3667] focus:outline-none"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title} ({service.pricePlaceholder})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="mb-1.5 block text-xs font-medium text-[#3b3437]"
                      >
                        Preferred date
                      </label>
                      <input
                        id="booking-date"
                        name="date"
                        type="date"
                        min={todayIso}
                        required
                        value={preferredDate}
                        onChange={(event) => setPreferredDate(event.target.value)}
                        className="min-h-[46px] w-full rounded-lg border border-[#dcd2d6] bg-white px-3.5 text-sm text-[#1c191a] focus:border-[#bf3667] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="mb-1.5 block text-xs font-medium text-[#3b3437]"
                      >
                        Preferred time
                      </label>
                      <select
                        id="booking-time"
                        name="time"
                        value={preferredTime}
                        onChange={(event) => setPreferredTime(event.target.value)}
                        className="min-h-[46px] w-full rounded-lg border border-[#dcd2d6] bg-white px-3.5 text-sm text-[#1c191a] focus:border-[#bf3667] focus:outline-none"
                      >
                        <option value="09:00">9:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="13:00">1:00 PM</option>
                        <option value="15:00">3:00 PM</option>
                        <option value="17:00">5:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <fieldset>
                    <legend className="mb-2 block text-xs font-medium text-[#3b3437]">
                      Appointment location
                    </legend>
                    <div className="grid grid-cols-2 gap-2.5">
                      {(['Studio', 'Home Service'] as const).map((option) => {
                        const isSelected = locationType === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setLocationType(option)}
                            aria-pressed={isSelected}
                            className={`min-h-[46px] rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
                              isSelected
                                ? 'border-[#bf3667] bg-[#f7ecf0] text-[#8e2349]'
                                : 'border-[#dcd2d6] bg-white text-[#4f4649] hover:border-[#bfa9b2]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                    {locationType === 'Home Service' && (
                      <p className="mt-2 text-xs text-[#6f6468]">
                        Travel fee depends on your Lagos neighborhood and is confirmed on WhatsApp.
                      </p>
                    )}
                  </fieldset>

                  {errorMessage && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[#e7b7c6] bg-[#fdf2f5] px-3.5 py-2.5 text-xs font-medium text-[#8e2349]"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] w-full items-center justify-center rounded-lg bg-[#bf3667] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#a02a54] active:scale-[0.99]"
                  >
                    Request Appointment
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
