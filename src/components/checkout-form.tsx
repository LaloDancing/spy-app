
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingBag, Wallet } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { createPreference } from "@/app/actions";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

const formSchema = z.object({
  name: z.string().min(3, { message: "El nombre es requerido." }),
  email: z.string().email({ message: "Por favor ingrese un correo electrónico válido." }),
  confirmEmail: z.string().email({ message: "Por favor ingrese un correo electrónico válido." }),
}).refine((data) => data.email === data.confirmEmail, {
  message: "Los correos electrónicos no coinciden.",
  path: ["confirmEmail"],
});

export function CheckoutForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      confirmEmail: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    try {
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'InitiateCheckout');
      }
      
      const preferenceUrl = await createPreference({
        name: values.name,
        email: values.email,
      });

      if (preferenceUrl) {
        router.push(preferenceUrl);
      } else {
        throw new Error("No se pudo obtener la URL de pago.");
      }
    } catch (error) {
      console.error("Error creating preference:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Hubo un problema al procesar tu pago. Por favor, intenta de nuevo.",
      });
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Card className="w-full border-primary/50">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
              <ShoppingBag className="w-7 h-7 text-primary"/>
              <CardTitle className="text-2xl text-primary">Completa tus datos para comprar</CardTitle>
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
                    <FormLabel>Nombre</FormLabel>
                    <FormControl>
                      <Input placeholder="Ej: Maria" {...field} />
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
                name="confirmEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirma tu Correo Electrónico</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="ejemplo@correo.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <Button type="submit" disabled={isSubmitting} className="w-full bg-[#009EE3] hover:bg-[#009EE3]/90 text-white font-bold py-3 text-lg">
                  <Wallet className="mr-2 h-6 w-6" />
                  {isSubmitting ? 'Procesando...' : 'Obtener Aplicación'}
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
    </>
  );
}
