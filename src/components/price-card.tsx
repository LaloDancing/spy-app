import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';

export function PriceCard() {
  const features = [
    "Obten acceso inmediato a la app.",
    "Pago único por un valor incomparable.",
    "Garantía de 7 dias.",
    "Pago seguro a traves de mercado pago"
  ];

  return (
    <Card className="border-primary border-2 shadow-lg">
      <CardHeader className="items-center text-center">
        <Badge className="w-fit bg-destructive text-destructive-foreground mb-4">-50% DCTO</Badge>
        <CardTitle className="text-2xl">Acceso de por vida</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-2 my-4">
          <span className="text-5xl font-bold text-primary">$9.990</span>
          <span className="text-xl text-muted-foreground line-through">$19.980</span>
        </div>
        <ul className="mt-6 space-y-4 text-sm">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
