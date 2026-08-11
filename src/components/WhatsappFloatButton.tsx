import { MessageCircle } from 'lucide-react';
import { storeInfo } from '@/data/store';

export default function WhatsappFloatButton() {
  return (
    <a
      href={storeInfo.social.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar connosco no WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl shadow-green-900/50 transition-transform hover:scale-110 active:scale-95 md:bottom-8 md:right-8"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-green-500/60" />
    </a>
  );
}
