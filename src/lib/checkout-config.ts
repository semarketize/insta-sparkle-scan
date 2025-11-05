// Configuração do checkout externo
export const CHECKOUT_URL = import.meta.env.VITE_CHECKOUT_URL || 
  "https://pay.hotmart.com/seu-produto"; // Configure no .env

export const openCheckout = () => {
  window.open(CHECKOUT_URL, '_blank', 'noopener,noreferrer');
};
