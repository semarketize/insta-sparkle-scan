import { useEffect, useState } from 'react';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Coins as CoinsIcon, Check } from 'lucide-react';

interface CoinPackage {
  id: string;
  name: string;
  coins_amount: number;
  price_brl: number;
  discount_percentage: number;
  order_position: number;
}

export default function Coins() {
  const { coinsBalance } = useApp();
  const { toast } = useToast();
  const [packages, setPackages] = useState<CoinPackage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const { data, error } = await supabase
        .from('coin_packages')
        .select('*')
        .eq('is_active', true)
        .order('order_position');

      if (error) throw error;
      setPackages(data || []);
    } catch (error: any) {
      toast({
        title: 'Erro ao carregar pacotes',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = (pkg: CoinPackage) => {
    toast({
      title: 'Em breve!',
      description: 'A integração de pagamento será implementada em breve.',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardHeader />
        <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-[50vh]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Comprar Coins</h1>
          <p className="text-muted-foreground mb-4">
            Escolha o pacote ideal para você
          </p>
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-6 py-3 rounded-full">
            <CoinsIcon className="h-5 w-5" />
            <span className="font-bold">Saldo Atual: {coinsBalance} coins</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {packages.map((pkg) => (
            <Card 
              key={pkg.id} 
              className={`relative hover:shadow-xl transition-all ${
                pkg.discount_percentage > 0 ? 'border-primary shadow-lg scale-105' : ''
              }`}
            >
              {pkg.discount_percentage > 0 && (
                <div className="absolute -top-3 right-4">
                  <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                    -{pkg.discount_percentage}% OFF
                  </Badge>
                </div>
              )}
              
              <CardHeader>
                <CardTitle className="text-center">{pkg.name}</CardTitle>
                <CardDescription className="text-center">
                  {pkg.coins_amount} coins
                </CardDescription>
              </CardHeader>
              
              <CardContent className="text-center space-y-4">
                <div>
                  <div className="text-3xl font-bold text-primary">
                    R$ {pkg.price_brl.toFixed(2)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    R$ {(pkg.price_brl / pkg.coins_amount).toFixed(2)} por coin
                  </div>
                </div>

                <Button 
                  className="w-full" 
                  onClick={() => handlePurchase(pkg)}
                  variant={pkg.discount_percentage > 0 ? 'default' : 'outline'}
                >
                  Comprar Agora
                </Button>

                <div className="space-y-2 text-sm text-muted-foreground text-left">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>{pkg.coins_amount} avaliações</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>Validade ilimitada</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>Suporte prioritário</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Por que comprar coins?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-muted-foreground">
                ✨ <strong>Análises ilimitadas:</strong> Avalie quantos perfis quiser
              </p>
              <p className="text-muted-foreground">
                📊 <strong>Relatórios detalhados:</strong> Receba insights completos sobre seu perfil
              </p>
              <p className="text-muted-foreground">
                🎯 <strong>Melhore sua presença:</strong> Otimize seu perfil baseado em dados
              </p>
              <p className="text-muted-foreground">
                💎 <strong>Sem validade:</strong> Use seus coins quando quiser
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
