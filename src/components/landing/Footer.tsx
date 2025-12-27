import { Instagram, Mail, MessageCircle } from 'lucide-react';
import logo from '@/assets/logo_branca_avaliagram.webp';
export function Footer() {
  const currentYear = new Date().getFullYear();
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <footer className="bg-card/50 border-t border-border/50 backdrop-blur-sm">
      
    </footer>;
}