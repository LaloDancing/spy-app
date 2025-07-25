import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { PlayCircle } from "lucide-react";
import { CheckoutForm } from "@/components/checkout-form";
import { PriceCard } from "@/components/price-card";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <Alert className="mb-8 border-accent/50 bg-accent/10">
          <PlayCircle className="h-5 w-5 text-accent" />
          <AlertTitle className="font-bold text-accent">¡Importante!</AlertTitle>
          <AlertDescription>
            Dale play al video y ve cómo funciona la App.
          </AlertDescription>
        </Alert>

        <div className="aspect-video mb-8 shadow-lg rounded-lg overflow-hidden">
          <iframe
            src="https://player.vimeo.com/video/1104549971?title=0&byline=0&portrait=0"
            className="w-full h-full"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title="Insight Now App Demo"
          ></iframe>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mt-12">
        <div className="w-full lg:w-2/5 order-1 lg:order-1 space-y-8">
          <PriceCard />
        </div>
        <div className="w-full lg:w-3/5 order-2 lg:order-2 space-y-8">
          <CheckoutForm />
          <Testimonials />
        </div>
      </div>
    </div>
  );
}
