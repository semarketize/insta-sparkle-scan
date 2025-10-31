import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Como funciona a análise do perfil?',
    answer: 'Nossa IA avalia 6 categorias essenciais do seu perfil: foto de perfil, biografia, nome de usuário, chamada para ação, link na bio e destaques. Você recebe uma pontuação e recomendações específicas para cada categoria.'
  },
  {
    question: 'Preciso pagar para usar?',
    answer: 'Ao criar sua conta, você ganha 3 análises grátis! Depois, você pode comprar pacotes de coins para fazer mais análises quando precisar.'
  },
  {
    question: 'Quanto tempo leva a análise?',
    answer: 'Menos de 30 segundos! Basta fazer o upload da screenshot do seu perfil e nossa IA faz o resto.'
  },
  {
    question: 'Os dados são seguros?',
    answer: 'Sim! Todas as suas informações e análises são armazenadas de forma segura e apenas você tem acesso a elas.'
  },
  {
    question: 'Posso analisar qualquer tipo de perfil?',
    answer: 'Sim! A ferramenta funciona para qualquer tipo de perfil do Instagram, seja pessoal ou profissional.'
  },
  {
    question: 'Vou receber atualizações das análises?',
    answer: 'Sim! Você pode fazer múltiplas análises ao longo do tempo e acompanhar sua evolução no histórico.'
  }
];

export const FAQSection = () => {
  return (
    <section className="py-16 px-4 bg-glass">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-lg text-muted-foreground">
            Tire suas dúvidas sobre o Avaliagram
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card-glass border border-primary/20 rounded-lg px-6"
            >
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
