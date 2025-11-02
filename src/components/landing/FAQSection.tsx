import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useApp } from '@/context/AppContext';

export const FAQSection = () => {
  const { t } = useApp();
  const items = t.faq.items;

  return (
    <section className="py-16 px-4 bg-glass">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            {t.faq.title}
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {items.map((item: any, index: number) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card-glass border border-primary/20 rounded-lg px-6"
            >
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold">{item.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
