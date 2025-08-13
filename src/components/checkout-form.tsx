
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingBag, Wallet } from "lucide-react";
import Image from "next/image";
import Script from "next/script";

export function CheckoutForm() {

  return (
    <>
      <Card className="w-full border-primary/50">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
              <ShoppingBag className="w-7 h-7 text-primary"/>
              <CardTitle className="text-2xl text-primary">Completa tu compra de forma segura</CardTitle>
          </div>
          <CardDescription>Una vez hecha la compra a través de Mercado Pago, recibirás el acceso a la aplicación a través de tu correo electrónico.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center">
             <Script 
                src="https://www.mercadopago.cl/integrations/v1/web-payment-checkout.js"
                data-preference-id="403935839-cbbeb720-9fb5-4a6b-a448-0aa71dd565f4" 
                data-source="button"
              />
          </div>
           <div className="mt-4 flex justify-center">
            <Image
              src="https://controlchat.site/whatspy-4/images/mercado-pago-logo-vector.png"
              alt="Mercado Pago Logo"
              width={150}
              height={45}
            />
          </div>
        </CardContent>
      </Card>
    </>
  );
}
