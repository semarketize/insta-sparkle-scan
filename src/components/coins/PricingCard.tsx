import { Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface PricingCardProps {
  name: string;
  coins: number;
  price: number;
  discount?: number;
  badge?: string;
  features: string[];
  popular?: boolean;
}

export const PricingCard: React.FC<PricingCardProps> = ({
  name,
  coins,
  price,
  discount,
  badge,
  features,
  popular = false,
}) => {
  return (
    <Card className={`relative ${popular ? 'border-2 border-primary shadow-lg' : ''}`}>
      {badge && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-button text-white">
          {badge}
        </Badge>
      )}
      
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-2xl mb-2">{name}</CardTitle>
        <CardDescription className="text-4xl font-bold text-foreground">
          R$ {price.toFixed(2)}
        </CardDescription>
        <div className="flex items-center justify-center gap-2 mt-2">
          <span className="text-3xl font-bold text-primary">{coins}</span>
          <span className="text-lg text-muted-foreground">coins</span>
        </div>
        {discount && discount > 0 && (
          <Badge variant="secondary" className="mt-2">
            {discount}% de desconto
          </Badge>
        )}
      </CardHeader>

      <CardContent>
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <span className="text-sm text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter>
        <Button 
          className="w-full bg-gradient-button text-white"
          size="lg"
          disabled
        >
          Em Breve
        </Button>
        <p className="text-xs text-center text-muted-foreground mt-2 w-full">
          Pagamento seguro disponível em breve
        </p>
      </CardFooter>
    </Card>
  );
};
