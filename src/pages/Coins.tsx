import { ArrowLeft, Shield, Headphones, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/shared/Header';
import { PricingCard } from '@/components/coins/PricingCard';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function Coins() {
  const navigate = useNavigate();

  const plans = [
    {
      name: 'Starter',
      coins: 5,
      price: 27.00,
      features: [
        '5 análises completas',
        'Feedback detalhado de todas as categorias',
        'Ações prioritárias personalizadas',
        'Histórico salvo permanentemente',
        'Suporte via WhatsApp',
      ],
    },
    {
      name: 'Popular',
      coins: 15,
      price: 67.00,
      discount: 17,
      badge: 'Mais Popular',
      popular: true,
      features: [
        '15 análises completas',
        'Feedback detalhado de todas as categorias',
        'Ações prioritárias personalizadas',
        'Histórico salvo permanentemente',
        'Suporte prioritário via WhatsApp',
        'Comparações ao longo do tempo',
      ],
    },
    {
      name: 'Pro',
      coins: 30,
      price: 117.00,
      discount: 28,
      badge: 'Melhor Custo-Benefício',
      features: [
        '30 análises completas',
        'Feedback detalhado de todas as categorias',
        'Ações prioritárias personalizadas',
        'Histórico salvo permanentemente',
        'Suporte VIP via WhatsApp',
        'Comparações ao longo do tempo',
        'Acesso antecipado a novas funcionalidades',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-app">
      <Header />

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Button>

        <div className="text-center mb-12" id="precos">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Escolha seu Plano de <span className="text-gradient-primary">Coins</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Invista no crescimento do seu perfil no Instagram com análises profissionais
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => (
            <PricingCard
              key={plan.name}
              name={plan.name}
              coins={plan.coins}
              price={plan.price}
              discount={plan.discount}
              badge={plan.badge}
              features={plan.features}
              popular={plan.popular}
            />
          ))}
        </div>

        {/* Guarantees Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Garantia de 7 Dias</h3>
            <p className="text-sm text-muted-foreground">
              Não ficou satisfeito? Devolvemos 100% do seu dinheiro
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Headphones className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Suporte Dedicado</h3>
            <p className="text-sm text-muted-foreground">
              Nossa equipe está pronta para ajudar via WhatsApp
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Coins Não Expiram</h3>
            <p className="text-sm text-muted-foreground">
              Use seus coins quando quiser, sem pressa
            </p>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">
            Perguntas Frequentes sobre Coins
          </h2>
          
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>O que são coins?</AccordionTrigger>
              <AccordionContent>
                Coins são créditos que você usa para fazer análises do seu perfil. Cada análise completa custa 1 coin e você pode comprar pacotes com desconto.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>Os coins expiram?</AccordionTrigger>
              <AccordionContent>
                Não! Seus coins ficam disponíveis indefinidamente. Você pode usar quando quiser, sem pressa.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>Como funciona a garantia?</AccordionTrigger>
              <AccordionContent>
                Se você não ficar satisfeito com nossas análises nos primeiros 7 dias após a compra, devolvemos 100% do seu dinheiro, sem perguntas.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger>Posso compartilhar meus coins?</AccordionTrigger>
              <AccordionContent>
                Não. Os coins são pessoais e vinculados à sua conta. Cada pessoa precisa ter sua própria conta e coins para fazer análises.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger>Qual plano devo escolher?</AccordionTrigger>
              <AccordionContent>
                Depende de quantas análises você planeja fazer. O plano Popular (15 coins) é ideal para quem quer acompanhar seu progresso mensalmente. O Pro oferece o melhor custo-benefício para uso intensivo.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger>Quando o pagamento estará disponível?</AccordionTrigger>
              <AccordionContent>
                Estamos finalizando a integração com os meios de pagamento. Em breve você poderá comprar coins de forma segura e rápida. Cadastre-se agora para ser notificado quando o sistema de pagamentos estiver ativo!
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      <WhatsAppButton />
    </div>
  );
}
