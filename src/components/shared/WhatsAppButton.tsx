import { MessageCircle } from 'lucide-react';

export const WhatsAppButton = () => {
  const whatsappLink = 'https://wa.me/message/ZCJCGUYCFQ2XK1';
  
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all hover:scale-110 active:scale-95"
      aria-label="Contato WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
};
