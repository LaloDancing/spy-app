
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";
import { useEffect, useState } from "react";

export default function PoliticasDePrivacidadPage() {
  const [lastUpdated, setLastUpdated] = useState('');

  useEffect(() => {
    setLastUpdated(new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-4">
            <FileText className="h-8 w-8 text-primary" />
            <CardTitle className="text-3xl">Políticas de Privacidad</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground prose">
          <p>Última actualización: {lastUpdated}</p>
          <p>
            Bienvenido a Insight Now. Respetamos tu privacidad y estamos comprometidos a proteger tus datos personales. Esta política de privacidad te informará sobre cómo cuidamos tus datos personales cuando visitas nuestro sitio web (independientemente de dónde lo visites) y te informará sobre tus derechos de privacidad y cómo la ley te protege.
          </p>

          <h3 className="font-semibold text-foreground">1. Información importante y quiénes somos</h3>
          <p>
            Esta política de privacidad tiene como objetivo darte información sobre cómo Insight Now recopila y procesa tus datos personales a través del uso de este sitio web, incluidos los datos que puedas proporcionar a través de este sitio al comprar un producto o servicio.
          </p>
          
          <h3 className="font-semibold text-foreground">2. Los datos que recopilamos sobre ti</h3>
          <p>
            Podemos recopilar, usar, almacenar y transferir diferentes tipos de datos personales sobre ti que hemos agrupado de la siguiente manera:
          </p>
          <ul>
            <li><strong>Datos de Identidad:</strong> incluyen nombre, apellido, nombre de usuario o identificador similar.</li>
            <li><strong>Datos de Contacto:</strong> incluyen dirección de correo electrónico y números de teléfono.</li>
            <li><strong>Datos Técnicos:</strong> incluyen la dirección del protocolo de Internet (IP), tus datos de inicio de sesión, tipo y versión del navegador, configuración y ubicación de la zona horaria, tipos y versiones de complementos del navegador, sistema operativo y plataforma, y ​​otra tecnología en los dispositivos que utilizas para acceder a este sitio web.</li>
          </ul>

          <h3 className="font-semibold text-foreground">3. Cómo se recopilan tus datos personales</h3>
          <p>
            Utilizamos diferentes métodos para recopilar datos de y sobre ti, incluso a través de: interacciones directas. Puedes darnos tu identidad y datos de contacto rellenando formularios o contactándonos por correo. Esto incluye los datos personales que proporcionas cuando:
          </p>
          <ul>
            <li>Solicitas nuestros productos o servicios;</li>
            <li>Creas una cuenta en nuestro sitio web;</li>
            <li>Nos das tu opinión.</li>
          </ul>

          <h3 className="font-semibold text-foreground">4. Seguridad de los datos</h3>
          <p>
            Hemos implementado medidas de seguridad adecuadas para evitar que tus datos personales se pierdan accidentalmente, se usen o se acceda a ellos de forma no autorizada, se alteren o se divulguen. Además, limitamos el acceso a tus datos personales a aquellos empleados, agentes, contratistas y otros terceros que tienen una necesidad comercial de conocerlos.
          </p>

          <h3 className="font-semibold text-foreground">5. Contacto</h3>
          <p>
            Si tienes alguna pregunta sobre esta política de privacidad, contáctanos en: <a href="mailto:info@controlchat.site" className="text-primary hover:underline">info@controlchat.site</a>.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
