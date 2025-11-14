
import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, Share2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

const logos = [
  { src: "https://drive.google.com/uc?export=view&id=1k3rTSo5M3HwQrFPLSwIs9I_vVpj3nY6i", alt: "Logo 1", category: 'logo' },
  { src: "https://drive.google.com/uc?export=view&id=1HZm0B7eWCKnUyp64n9SK7QIJ7KIt0jNT", alt: "Logo 2", category: 'logo' },
  { src: "https://drive.google.com/uc?export=view&id=1eETkdMDsAnFQP6UPUVywLIMzFaCyU7Zq", alt: "Logo 3", category: 'logo' },
  { src: "https://drive.google.com/uc?export=view&id=1dEBfpX6sgTm4m7bcDJTOhze5dtoEmNCh", alt: "Logo 4", category: 'logo' },
  { src: "https://drive.google.com/uc?export=view&id=1JPcvKQK-9Kj-VeZ0Ay-315kIXO40MLu-", alt: "Logo 5", category: 'logo' },
  { src: "https://drive.google.com/uc?export=view&id=1s1sFlxbzTZcyddDmpXpA2zkqdt-XTqcL", alt: "Logo 6", category: 'logo' },
  { src: "https://drive.google.com/uc?export=view&id=1p6ye7XTDRyUnu3G-4M3Y9wa--ezWTZaL", alt: "Logo 7", category: 'logo' },
  { src: "https://drive.google.com/uc?export=view&id=1GVF1yni2DLUx7-gezG93ufNVuZfb9NST", alt: "Logo 8", category: 'logo' },
  { src: "https://drive.google.com/uc?export=view&id=1_FZi9Kui-I4u9__oiEZKwahLrY6zE5J_", alt: "Logo 9", category: 'logo' },
  { src: "https://drive.google.com/uc?export=view&id=1VvYYzeJMSxAtGl1kbI0EJZDV4lPmfeXq", alt: "Logo 10", category: 'logo' },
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
    const heroBg = PlaceHolderImages.find((img) => img.id === 'hero-bg');

  return (
    <div>
        <section id="hero-branding" className="relative py-24 text-center md:py-32">
            {heroBg && (
            <Image
                src={heroBg.imageUrl}
                alt={heroBg.description}
                data-ai-hint={heroBg.imageHint}
                fill
                className="-z-10 object-cover opacity-20"
            />
            )}
            <div className="container relative">
                <Badge>Special Offers</Badge>
                <h1 className="mt-4 font-headline text-4xl font-bold md:text-6xl">
                    Affordable Branding Deals for a Standout Look
                </h1>
                <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
                    Explore our professional branding packages, including custom logos, posters, and banners, all at unbeatable prices.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Button asChild size="lg">
                    <Link href="#branding-deals">
                        View All Deals <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                    </Button>
                </div>
            </div>
        </section>
    <div className="container py-12 md:py-24 text-center">
      <div id="branding-deals" className="relative mb-12 overflow-hidden rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 p-8 text-white shadow-lg md:p-12">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center">
          <h2 className="font-headline text-4xl font-bold md:text-5xl">Elevate Your Brand</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg opacity-90">
            Discover our branding solutions that make a lasting impact.
          </p>
          <Button asChild size="lg" className="mt-8 bg-white text-blue-600 hover:bg-gray-100">
            <Link href="/contact">Get a Quote</Link>
          </Button>
        </div>
      </div>
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Branding</h1>
      </div>

      <Tabs defaultValue="All" className="mt-12 w-full">
        <TabsList className="grid w-full grid-cols-1 sm:w-auto sm:grid-cols-4">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="All" className="mt-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
                {allItems.map((item, index) => (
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

           <TabsContent value="Logo" className="mt-8 space-y-8" id="logo">
            <Card className="group relative col-span-full overflow-hidden">
                <CardContent className="p-0">
                    <Image
                    src="https://picsum.photos/seed/mainlogo/1200/400"
                    alt="Main Logo Banner"
                    width={1200}
                    height={400}
                    className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100" />
                </CardContent>
            </Card>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
                {logos.map((item, index) => (
                    <Card key={index} className="group relative overflow-hidden">
                        <CardContent className="p-0">
                            <Image
                            src={item.src}
                            alt={item.alt}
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
          </TabsContent>

          <TabsContent value="Poster" className="mt-8 space-y-8" id="poster">
            <Card className="group relative col-span-full overflow-hidden">
                <CardContent className="p-0">
                    <Image
                    src="https://picsum.photos/seed/mainposter/1200/600"
                    alt="Main Poster Banner"
                    width={1200}
                    height={600}
                    className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100" />
                </CardContent>
            </Card>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
                {posters.map((item, index) => (
                    <Card key={index} className="group relative overflow-hidden">
                        <CardContent className="p-0">
                            <Image
                            src={item.src}
                            alt={item.alt}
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
          </TabsContent>

          <TabsContent value="Banner" className="mt-8 space-y-8" id="banner">
             <Card className="group relative col-span-full overflow-hidden">
                <CardContent className="p-0">
                    <Image
                    src="https://picsum.photos/seed/mainbanner/1200/300"
                    alt="Main Banner"
                    width={1200}
                    height={300}
                    className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100" />
                </CardContent>
            </Card>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                {banners.map((item, index) => (
                    <Card key={index} className="group relative overflow-hidden">
                        <CardContent className="p-0">
                            <Image
                            src={item.src}
                            alt={item.alt}
                            width={600}
                            height={300}
                            className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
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
      </Tabs>
    </div>
    </div>
  );
}
