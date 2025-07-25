import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";

export default function GarantiaPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-4">
            <ShieldCheck className="h-8 w-8 text-primary" />
            <CardTitle className="text-3xl">Política de Garantía</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground prose">
          <p>
            En Insight Now, estamos comprometidos con tu satisfacción. Creemos firmemente en la calidad y efectividad de nuestra aplicación. Por eso, ofrecemos una garantía de satisfacción total de 7 días.
          </p>
          <p>
            Si por alguna razón no estás completamente satisfecho con tu compra durante los primeros 7 días después de haberla realizado, te ofrecemos un reembolso completo de tu dinero, sin preguntas.
          </p>
          <h3 className="font-semibold text-foreground">¿Cómo funciona?</h3>
          <p>
            Es simple. Tienes una semana completa para probar nuestra aplicación y todas sus funcionalidades. Si sientes que no cumple con tus expectativas o no es lo que buscabas, solo tienes que contactar a nuestro equipo de soporte a través del correo electrónico <a href="mailto:info@controlchat.site" className="text-primary hover:underline">info@controlchat.site</a> con tu solicitud de reembolso.
          </p>
          <p>
            Procesaremos tu solicitud a la brevedad posible. Tu confianza es nuestra mayor prioridad, y queremos que te sientas completamente seguro al realizar tu compra.
          </p>
          <p className="font-semibold text-foreground">
            ¡Tu tranquilidad está garantizada!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
