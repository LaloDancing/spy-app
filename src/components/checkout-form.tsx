"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingBag } from "lucide-react";
import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

const formSchema = z.object({
  fullName: z.string().min(3, { message: "El nombre completo es requerido." }),
  email: z.string().email({ message: "Por favor ingrese un correo electrónico válido." }),
  phone: z.string().min(9, { message: "El número de teléfono es requerido." }),
});

export function CheckoutForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
    },
  });

  useEffect(() => {
    const button = document.querySelector('.mercadopago-button');
    if (button) {
      const handleClick = () => {
        if (typeof window.fbq === 'function') {
          window.fbq('track', 'InitiateCheckout');
        }
      };
      button.addEventListener('click', handleClick);
      return () => {
        button.removeEventListener('click', handleClick);
      };
    }
  }, []);

  return (
    <Card className="w-full border-primary/50">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
            <ShoppingBag className="w-7 h-7 text-primary"/>
            <CardTitle className="text-2xl text-primary">Completa tus datos para comprar</CardTitle>
        </div>
        <CardDescription>Una vez hecha la compra a traves de Mercado Pago, recibiras el acceso a la aplicacion a traves de tu correo electronico</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form className="space-y-6">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre Completo</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej: Maria Gonzalez" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Correo Electrónico</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="ejemplo@correo.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Número de Teléfono</FormLabel>
                  <FormControl>
                    <Input type="tel" placeholder="+56 9 1234 5678" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <div className="flex justify-center">
                 <Script src="https://www.mercadopago.cl/integrations/v1/web-payment-checkout.js"
                    data-preference-id="403935839-641a3803-5e82-400c-9118-60b389ea8e8f" data-source="button">
                </Script>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
