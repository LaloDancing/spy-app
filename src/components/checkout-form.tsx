
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createPreference } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const formSchema = z.object({
  name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
  email: z.string().email({ message: "Por favor, introduce un correo electrónico válido." }),
});

export function CheckoutForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'InitiateCheckout');
      }

      const { id } = await createPreference({
        title: "Acceso a Insight Now",
        price: 11990,
        payerEmail: values.email,
        payerName: values.name
      });
      
      window.location.href = `https://www.mercadopago.cl/checkout/v1/redirect?pref_id=${id}`;

    } catch (error) {
      toast({
        title: "Error",
        description: "Hubo un problema al procesar tu pago. Por favor, inténtalo de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="w-full border-primary/50">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
            <ShoppingBag className="w-7 h-7 text-primary"/>
            <CardTitle className="text-2xl text-primary">Completa tu compra de forma segura</CardTitle>
        </div>
        <CardDescription>Una vez hecha la compra a través de Mercado Pago, recibirás el acceso a la aplicación a través de tu correo electrónico.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre completo</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej: Juan Pérez" {...field} />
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
                    <Input placeholder="tu.correo@ejemplo.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full text-lg py-6" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Procesando...
                </>
              ) : (
                "Obtener Aplicación"
              )}
            </Button>
          </form>
        </Form>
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
  );
}
