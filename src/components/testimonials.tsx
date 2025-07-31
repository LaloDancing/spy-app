
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Star } from 'lucide-react';
import Image from "next/image";

const testimonialsData = [
  {
    name: "Sara J.",
    avatar: "https://controlchat.site/whatspy-4/images/mujer2.jpg",
    title: "la app realmente funciona",
    content: "no creia pero apenas pague, pude descargarla y enterarme de cosas que ni me imaginaba",
    rating: 5,
  },
  {
    name: "Miguel B.",
    avatar: "https://controlchat.site/whatspy-4/images/hombre.jpg",
    title: "gracias a esta app pude confirmar lo que mas temia...",
    content: "de que funciona funciona.",
    rating: 5,
  },
  {
    name: "Jéssica P.",
    avatar: "https://controlchat.site/whatspy-4/images/mujer.jpg",
    title: "ufff.. no me imagine que funcionara asi el tema..",
    content: "ufff... no me imagine que la app funcionaba asi... la verdad quede helada con lo que me entere",
    rating: 5,
  },
  {
    name: "Raul V.",
    avatar: "https://controlchat.site/whatspy-4/images/hombre.jpg",
    title: "increible lo que puede hacer la inteligencia artificial",
    content: "descargue la app ayer y ya la use, increible lo que puede hacer la inteligencia artificial",
    rating: 5,
  },
  {
    name: "Laura L.",
    avatar: "https://controlchat.site/whatspy-4/images/mujer.jpg",
    title: "gracias por abrirme los ojos..",
    content: "tenia dudas de que mi ex pareja me enganaba y con esta app pude confirmar, gracias por abrirme los ojos..",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-center mb-8 text-foreground">Lo que dicen nuestros clientes</h2>
       <div className="mb-8">
            <Image
              src="https://controlchat.site/whatspy-4/images/socialproof.png"
              alt="Social Proof"
              width={500}
              height={100}
              className="mx-auto"
            />
        </div>
      <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
        {testimonialsData.map((testimonial, index) => (
          <Card key={index} className="bg-card border-primary/20">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-card-foreground text-lg">{testimonial.name}</p>
                  <div className="flex mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="font-semibold italic text-primary">"{testimonial.title}"</p>
              <p className="text-muted-foreground mt-2">{testimonial.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
