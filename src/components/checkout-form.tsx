"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingBag, Wallet } from "lucide-react";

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

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout');
    }
    window.location.href = 'https://mpago.la/2tuJ8s9';
  }

  return (
    <Card className="w-full border-primary/50">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
            <ShoppingBag className="w-7 h-7 text-primary"/>
            <CardTitle className="text-2xl text-primary">Completa tus datos para comprar</CardTitle>
        </div>
        <CardDescription>Recibirás el acceso a la App en tu correo electrónico.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
            <Button type="submit" className="w-full text-white bg-[#009EE3] hover:bg-[#008acd] transition-colors shadow-md" size="lg">
              <Wallet className="mr-2 h-5 w-5" /> Comprar con Mercado Pago
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
