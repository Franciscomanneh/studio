
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Share2 } from 'lucide-react';

const posters = [
  { src: 'https://picsum.photos/seed/poster1/300/400', alt: 'Poster 1' },
  { src: 'https://picsum.photos/seed/poster2/300/400', alt: 'Poster 2' },
  { src: 'https://picsum.photos/seed/poster3/300/400', alt: 'Poster 3' },
  { src: 'https://picsum.photos/seed/poster4/300/400', alt: 'Poster 4' },
];

export default function PosterCatalogPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Poster Designs</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          A collection of our creative poster designs.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
        {posters.map((poster, index) => (
          <Card key={index} className="group relative overflow-hidden">
            <CardContent className="p-0">
              <Image
                src={poster.src}
                alt={poster.alt}
                width={300}
                height={400}
                className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-105"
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

    