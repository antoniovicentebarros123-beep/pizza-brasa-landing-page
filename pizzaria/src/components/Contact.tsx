import { ReactNode } from 'react';
import { Clock, Facebook, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { storeInfo } from '@/data/store';
import { normalizeAngolaPhone } from '@/utils/formatters';

export default function Contact() {
  const displayPhone = normalizeAngolaPhone(storeInfo.whatsappNumber).replace(
    /^244(\d{3})(\d{3})(\d{3})$/,
    '+244 $1 $2 $3'
  );

  return (
    <section id="contacto" className="bg-carvao-950 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-body text-xs font-bold uppercase tracking-widest text-brasa-400">
            Fale connosco
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Onde estamos & horários
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Info */}
          <div className="flex flex-col gap-5">
            <InfoRow icon={MapPin} title="Morada">
              {storeInfo.address}
              <span className="block text-white/40">{storeInfo.reference}</span>
            </InfoRow>

            <InfoRow icon={Clock} title="Horário de funcionamento">
              {storeInfo.hours.map((h) => (
                <span key={h.day} className="block">
                  {h.day}: <span className="text-white/50">{h.time}</span>
                </span>
              ))}
            </InfoRow>

            <InfoRow icon={Phone} title="Telefone / WhatsApp">
              {displayPhone}
            </InfoRow>

            <div className="mt-2 flex items-center gap-3">
              <a
                href={storeInfo.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-green-600 text-white transition-transform hover:scale-110"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={storeInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-orange-400 text-white transition-transform hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={storeInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white transition-transform hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Mapa */}
          <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
            <iframe
              title="Localização Pizza Brasa"
              src={storeInfo.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 320 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof MapPin;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 rounded-xl bg-white/5 p-4">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-brasa-500/15 text-brasa-400">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h3 className="font-display text-sm font-bold text-white">{title}</h3>
        <p className="mt-0.5 font-body text-sm leading-relaxed text-white/60">{children}</p>
      </div>
    </div>
  );
}
