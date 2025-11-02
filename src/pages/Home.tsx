import { LanguageSelector } from '@/components/shared/LanguageSelector';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { Header } from '@/components/shared/Header';
import { HeroSection } from '@/components/landing/HeroSection';
import { BenefitsSection } from '@/components/landing/BenefitsSection';
import { HowItWorksSection } from '@/components/landing/HowItWorksSection';
import { SocialProofSection } from '@/components/landing/SocialProofSection';
import { GuaranteeSection } from '@/components/landing/GuaranteeSection';
import { FAQSection } from '@/components/landing/FAQSection';
import { PricingCard } from '@/components/coins/PricingCard';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-app">
      <LanguageSelector />
      <Header />
      <HeroSection />
      <BenefitsSection />
      <HowItWorksSection />
      <SocialProofSection />
      
      {/* Pricing Section */}
      <section id="precos" className="py-16 md:py-24 px-4 bg-gradient-to-b from-background to-background/80">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Escolha Seu <span className="text-gradient-primary">Plano</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Invista no crescimento do seu Instagram com análises profissionais
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <PricingCard
              name="Starter"
              coins={5}
              price={47}
              features={[
                '5 Análises Completas',
                'Relatórios Detalhados',
                'Suporte por Email',
                'Acesso ao Checklist'
              ]}
            />
            <PricingCard
              name="Popular"
              coins={15}
              price={97}
              discount={31}
              badge="MAIS POPULAR"
              popular
              features={[
                '15 Análises Completas',
                'Relatórios Detalhados',
                'Suporte Prioritário',
                'Acesso ao Checklist',
                'Atualizações Mensais'
              ]}
            />
            <PricingCard
              name="Pro"
              coins={30}
              price={147}
              discount={48}
              features={[
                '30 Análises Completas',
                'Relatórios Detalhados',
                'Suporte VIP 24/7',
                'Acesso ao Checklist',
                'Consultoria Mensal',
                'Análises Ilimitadas'
              ]}
            />
          </div>
        </div>
      </section>

      <GuaranteeSection />
      <FAQSection />
      <WhatsAppButton />
    </div>
  );
}