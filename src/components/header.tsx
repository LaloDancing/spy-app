import Image from 'next/image';
import Link from 'next/link';

export function Header() {
  return (
    <header className="bg-primary">
      <div className="container mx-auto flex justify-center py-4">
        <Link href="/">
          <Image
            src="https://controlchat.site/whatspy-4/images/WhatSpy-LogoPNG-WEBP.jpg"
            alt="WhatSpy Logo"
            width={80}
            height={80}
            className="rounded-full border-2 border-white shadow-md"
            priority
          />
        </Link>
      </div>
    </header>
  );
}
