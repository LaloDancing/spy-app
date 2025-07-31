import Image from 'next/image';
import Link from 'next/link';
import { CountdownTimer } from './countdown-timer';

export function Header() {
  return (
    <header className="bg-primary">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center py-4 gap-4">
        <Link href="/">
          <Image
            src="https://controlchat.site/whatspy-4/images/WhatSpy-LogoPNG-WEBP.png"
            alt="WhatSpy Logo"
            width={80}
            height={80}
            className="rounded-full border-2 border-white shadow-md"
            priority
          />
        </Link>
        <CountdownTimer />
      </div>
    </header>
  );
}
