
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Share2 } from 'lucide-react';

const logos = [
  { src: 'https://picsum.photos/seed/logo1/300/300', alt: 'Logo 1' },
  { src: 'https://picsum.photos/seed/logo2/300/300', alt: 'Logo 2' },
  { src: 'https://picsum.photos/seed/logo3/300/300', alt: 'Logo 3' },
  { src: 'https://picsum.photos/seed/logo4/300/300', alt: 'Logo 4' },
  { src: 'https://picsum.photos/seed/logo5/300/300', alt: 'Logo 5' },
  { src: 'https://picsum.photos/seed/logo6/300/300', alt: 'Logo 6' },
];

export default function LogoCatalogPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Logo Designs</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          A collection of our finest logo designs.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
        {logos.map((logo, index) => (
          <Card key={index} className="group relative overflow-hidden">
            <CardContent className="p-0">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={300}
                height={300}
                className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                <Button size="icon" variant="secondary" className="rounded-full">
                  <Heart className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="secondary" className="rounded-full">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

    