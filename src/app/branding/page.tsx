
import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const logos = [
  { src: 'https://picsum.photos/seed/logo1/300/300', alt: 'Logo 1', category: 'logo' },
  { src: 'https://picsum.photos/seed/logo2/300/300', alt: 'Logo 2', category: 'logo' },
  { src: 'https://picsum.photos/seed/logo3/300/300', alt: 'Logo 3', category: 'logo' },
  { src: 'https://picsum.photos/seed/logo4/300/300', alt: 'Logo 4', category: 'logo' },
  { src: 'https://picsum.photos/seed/logo5/300/300', alt: 'Logo 5', category: 'logo' },
  { src: 'https://picsum.photos/seed/logo6/300/300', alt: 'Logo 6', category: 'logo' },
];

const posters = [
  { src: 'https://picsum.photos/seed/poster1/300/400', alt: 'Poster 1', category: 'poster' },
  { src: 'https://picsum.photos/seed/poster2/300/400', alt: 'Poster 2', category: 'poster' },
  { src: 'https://picsum.photos/seed/poster3/300/400', alt: 'Poster 3', category: 'poster' },
];

const banners = [
  { src: 'https://picsum.photos/seed/banner1/400/200', alt: 'Banner 1', category: 'banner' },
  { src: 'https://picsum.photos/seed/banner2/400/200', alt: 'Banner 2', category: 'banner' },
];

const categories = ['All', 'Logo', 'Poster', 'Banner'];

export default function BrandingPage() {
    const allItems = [...logos, ...posters, ...banners];
    const categoryMap: { [key: string]: typeof allItems } = {
        'All': allItems,
        'Logo': logos,
        'Poster': posters,
        'Banner': banners,
    }

  return (
    <div className="container py-12 md:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Branding</h1>
      </div>

      <Tabs defaultValue="All" className="mt-12 w-full">
        <TabsList className="grid w-full grid-cols-1 sm:w-auto sm:grid-cols-4">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
          ))}
        </TabsList>
        {categories.map((category) => (
          <TabsContent key={category} value={category} className="mt-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
                {(categoryMap[category] || []).map((item, index) => (
                    <Card key={index} className="group relative overflow-hidden">
                        <CardContent className="p-0">
                            <Image
                            src={item.src}
                            alt={item.alt}
                            width={400}
                            height={400}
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
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
