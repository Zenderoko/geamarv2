import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT } from "@/lib/content";

const WHATSAPP_PATH =
  "M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z";

const WA_LINK = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
  CONTACT.whatsappMessage,
)}`;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 448 512" className={className} aria-hidden="true">
      <path d={WHATSAPP_PATH} />
    </svg>
  );
}

/**
 * Sección #contacto del original (bloque f2c01116):
 * info-box "Contacto" (icono WhatsApp verde, título #0C1406) + tarjeta de
 * presentación con foto de perfil, datos de contacto y CTA WhatsApp.
 */
export default function Contacto() {
  return (
    <section
      id="contacto"
      className="flex flex-col items-center px-4 py-16 text-center"
    >
      {/* Info-box a6eb2f81 */}
      <div className="flex flex-col items-center">
        <WhatsAppIcon className="mb-3 h-10 w-10 fill-[#379237]" />
        <h2 className="text-center text-[30px] font-semibold leading-tight text-[#0C1406] md:text-[70px]">
          Contacto
        </h2>
        <div className="my-7.5 h-1.25 w-12.5 bg-[#379237]" />
      </div>

      {/* Tarjeta de presentación (bloque equipo uagb-team cbfa95b6) */}
      <div className="mt-10 w-full max-w-160 overflow-hidden rounded-2xl border border-[#d5ead8] bg-white shadow-xl">
        {/* Barra de acento de marca */}
        <div className="h-2 w-full bg-[#379237]" aria-hidden="true" />

        <div className="flex flex-col items-center gap-6 p-6 md:flex-row md:items-start md:gap-8 md:p-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/perfil-avatar.jpg"
            alt={`Foto de perfil de ${CONTACT.name}`}
            width={140}
            height={140}
            className="h-35 w-35 shrink-0 rounded-full object-cover ring-4 ring-[#d5ead8]"
          />

          <address className="w-full min-w-0 flex-1 not-italic text-center md:text-left">
            <h3 className="text-2xl font-bold text-[#0C1406]">
              {CONTACT.name}
            </h3>
            <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-[#379237]">
              {CONTACT.role}
            </p>
            <div className="my-4 h-px w-full bg-[#d5ead8]" aria-hidden="true" />

            <ul className="space-y-3 text-[15px] text-[#333]">
              <li className="flex items-center justify-center gap-3 md:justify-start">
                <Mail className="h-5 w-5 shrink-0 text-[#379237]" />
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="transition-colors hover:text-[#379237] hover:underline"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-center justify-center gap-3 md:justify-start">
                <Phone className="h-5 w-5 shrink-0 text-[#379237]" />
                <a
                  href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`}
                  className="transition-colors hover:text-[#379237] hover:underline"
                >
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex items-center justify-center gap-3 md:justify-start">
                <MapPin className="h-5 w-5 shrink-0 text-[#379237]" />
                <span>{CONTACT.location}</span>
              </li>
            </ul>

            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1ebc59] hover:shadow-lg active:scale-95"
            >
              <WhatsAppIcon className="h-4 w-4 fill-white" />
              Escríbenos por WhatsApp
            </a>
          </address>
        </div>
      </div>
    </section>
  );
}
