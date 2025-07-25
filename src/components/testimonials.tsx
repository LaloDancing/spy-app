import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Star } from 'lucide-react';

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
];

export function Testimonials() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-center mb-6">Testimonios de Clientes</h2>
      <div className="space-y-4">
        {testimonialsData.map((testimonial, index) => (
          <Card key={index} className="bg-card">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-card-foreground">{testimonial.name}</p>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="font-semibold italic text-card-foreground">"{testimonial.title}"</p>
              <p className="text-muted-foreground mt-2">{testimonial.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
