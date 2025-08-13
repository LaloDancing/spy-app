
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star } from 'lucide-react';

export function PriceCard() {
  const features = [
    "Recibes el acceso instantáneo e ilimitado a la Aplicación y todas sus funciones.",
    "Realiza un solo pago y olvídate de suscripciones mensuales.",
    "Tu satisfacción garantizada o te devolvemos tu dinero (7 días).",
    "Compra 100% segura y protegida con Mercado Pago."
  ];

  return (
    <Card className="border-primary border-2 shadow-xl flex flex-col">
      <CardHeader className="items-center text-center pb-4">
        <Badge className="w-fit bg-destructive text-destructive-foreground mb-4 font-bold py-2 px-4 text-base">-40% DCTO HOY</Badge>
        <CardTitle className="text-3xl font-extrabold">Luego de pagar recibes el acceso instantáneo a la Aplicación</CardTitle>
        <CardDescription className="text-base text-muted-foreground pt-2">Una vez hecho el pago, aparecerá el acceso a la plataforma de forma instantánea</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow">
        <div className="flex flex-col items-center justify-center gap-2 my-4 text-center">
          <span className="text-6xl font-bold text-primary">$11.990</span>
          <span className="text-2xl text-muted-foreground line-through">$19.990</span>
          <span className="text-sm text-foreground">CLP / Pago único</span>
        </div>
        <ul className="mt-6 space-y-4 text-md flex-grow">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className="h-5 w-5 text-primary mt-1 shrink-0" />
              <span className="text-card-foreground">{feature}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 text-center">
            <div className="flex justify-center items-center gap-1">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            </div>
            <p className="text-sm text-muted-foreground mt-2">Más de 3.500 clientes satisfechos</p>
        </div>
      </CardContent>
    </Card>
  );
}
