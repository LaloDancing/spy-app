import { Lock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-gray-300 mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center space-y-6">
          <div className="flex items-center space-x-2 text-sm">
            <Lock className="h-4 w-4 text-green-400" />
            <span>Pago seguro encriptado con SSL de 256 bits</span>
          </div>

          <div className="flex space-x-4 text-sm">
            <Link href="/politicas-de-privacidad" className="hover:text-white transition-colors">
              Políticas de Privacidad
            </Link>
            <Link href="/garantia" className="hover:text-white transition-colors">
              Garantía
            </Link>
          </div>

          <div>
            <a href="mailto:info@controlchat.site" className="text-sm hover:text-white transition-colors">
              info@controlchat.site
            </a>
          </div>

          <div>
            <Image
              src="https://controlchat.site/whatspy-4/images/mercado-pago-logo-vector.png"
              alt="Mercado Pago Logo"
              width={100}
              height={30}
              className="brightness-0 invert"
            />
          </div>

          <div className="text-xs text-gray-500 pt-4 border-t border-gray-700 w-full text-center">
            <p>&copy; {currentYear} Insight Now. Todos los derechos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
