import { MessageCircle } from 'lucide-react';

export const WhatsAppButton = () => {
  const whatsappNumber = '5575992794737';
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  
  return (
    <a 
      href={whatsappLink} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-lg hover:shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95"
      aria-label="Contato WhatsApp"
    >
      <MessageCircle className="w-8 h-8" fill="currentColor" />
    </a>
  );
};