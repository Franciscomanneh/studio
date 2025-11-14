
'use client';

import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, Share2, ArrowRight, MessageCircle, Users, Clock, Code, Rocket, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { HOW_I_WORK_STEPS } from '@/lib/data';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';


const logos = [
  { src: "https://drive.google.com/uc?export=download&id=11llg-W90QQHjuuen8Udx3EydyHlJXAHH", alt: "Logo 1", category: 'Logo', price: "D100" },
  { src: "https://drive.google.com/uc?export=download&id=1AJBlrJHHtc-Zr1Iysii5q0dlYvj3izv5", alt: "Logo 2", category: 'Logo', price: "D100" },
  { src: "https://drive.google.com/uc?export=download&id=17qyanQL42xb3PadGznjCpegDcGN1_Dy7", alt: "Logo 3", category: 'Logo', price: "D100" },
  { src: "https://drive.google.com/uc?export=download&id=15OwDHu3WqpBWjmmsR25bcSw93cGKE6kN", alt: "Logo 5", category: 'Logo', price: "D100" },
  { src: "https://drive.google.com/uc?export=download&id=1f9THcI-zNrGrTmuQnCdDHuXw6gYPPtI-", alt: "Logo 6", category: 'Logo', price: "D100" },
  { src: "https://drive.google.com/uc?export=download&id=1MlgABV7gW-wElH-5l2ngB9XRQqe7nFsx", alt: "Logo 7", category: 'Logo', price: "D100" },
];

const posters = [
  { src: "https://drive.google.com/uc?export=download&id=1AIjxGnYhKVms8n-VTYWCs-qbGEhL8ih1", alt: "Poster 1", category: 'Poster', price: "D150" },
  { src: "https://drive.google.com/uc?export=download&id=1tGTes38JK4_nlDH0B5Fu7qYeopGZ2V_0", alt: "Poster 2", category: 'Poster', price: "D150" },
  { src: "https://drive.google.com/uc?export=download&id=1pzovmEhofPDHrmklRQWzsvi07WNousQW", alt: "Poster 3", category: 'Poster', price: "D150" },
];

const banners = [
    { src: "https://drive.google.com/uc?export=download&id=150pnPLY41mrzaZdtf_1jmaNhDBecrw7x", alt: "Banner 1", category: 'Banner', price: "D250" },
    { src: "https://drive.google.com/uc?export=download&id=1UkoUhCrW1uR89MF0dx1M-vOFFqEIUzIi", alt: "Banner 2", category: 'Banner', price: "D250" },
];

const allItems = [...logos, ...posters, ...banners];
const categories = ['All', 'Logo', 'Poster', 'Banner'];

const customHowItWorksSteps = [
    { title: "Explore", description: "Browse through our sample projects and see the kind of websites, apps, and chatbots we can create." },
    { title: "Choose", description: "Select a template or design that fits your business style and vision." },
    { title: "Share", description: "Tell us about your business, brand colors, content, and any special requirements." },
    { title: "Customize", description: "Our team modifies the template to match your business perfectly, making it ready for launch." },
    { title: "Launch", description: "Receive your completed project and start using it immediately for your business." }
];

const workProcessIcons: { [key: string]: React.ElementType } = {
  Explore: Users,
  Choose: Clock,
  Share: Code,
  Customize: Rocket,
  Launch: Star,
};


export default function BrandingPage() {
    const heroBg = PlaceHolderImages.find((img) => img.id === 'hero-bg');
    const searchParams = useSearchParams();
    const tab = searchParams.get('tab');
    const [activeTab, setActiveTab] = useState(tab || 'All');

    useEffect(() => {
        if (tab && categories.includes(tab)) {
            setActiveTab(tab);
        }
    }, [tab]);


    const renderCard = (item: typeof allItems[0], index: number) => (
        <Card key={`${item.category}-${index}`} className="group flex flex-col overflow-hidden text-center">
            <CardHeader className="p-0">
                <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.category === 'Poster' ? 800 : 600}
                    height={item.category === 'Poster' ? 1200 : (item.category === 'Banner' ? 300 : 500)}
                    className={`w-full object-contain transition-transform duration-300 group-hover:scale-105 ${item.category === 'Poster' ? 'aspect-[3/4]' : (item.category === 'Banner' ? 'aspect-video' : 'aspect-square')}`}
                />
            </CardHeader>
            <CardContent className="flex-1 p-6 text-left">
                <CardTitle className="font-headline text-xl capitalize">{item.category} Design</CardTitle>
            </CardContent>
            <CardFooter className="flex justify-between items-center bg-card p-6">
                <p className="font-bold text-lg text-primary">{item.price}</p>
                <Button asChild variant="outline">
                  <Link href={`/branding/${item.category.toLowerCase()}`}>View Deal</Link>
                </Button>
            </CardFooter>
        </Card>
    );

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
                    Choose a template, and we’ll customize it to perfectly match your business needs.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Button asChild size="lg">
                        <Link href="/contact">Free Consultation</Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                        <Link href="https://wa.me/2203137203" target="_blank">
                            <MessageCircle className="mr-2 h-5 w-5" />
                            Chat on WhatsApp
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    <div className="container py-12 md:py-24 text-center">
      <div id="branding-deals" className="text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Deals</h1>
      </div>
      
       <section id="how-i-work" className="py-12 md:py-24 text-center">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">How It Works</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            A simple process to get your custom design ready in no time.
          </p>
        </div>
        <div className="relative mt-12">
          <div className="absolute left-1/2 top-5 h-px w-full max-w-4xl -translate-x-1/2 bg-border"></div>
          <div className="relative mx-auto flex max-w-4xl justify-between">
            {customHowItWorksSteps.map((step, index) => (
              <div key={step.title} className="z-10 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                {index + 1}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-5">
          {customHowItWorksSteps.map((step) => {
            const Icon = workProcessIcons[step.title];
            return (
              <Card key={step.title} className="text-center">
                <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {Icon && <Icon className="h-6 w-6" />}
                  </div>
                  <h3 className="font-headline text-xl font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="mt-16 text-center">
          <Button asChild size="lg">
            <Link href="https://wa.me/2203137203" target="_blank">
              <MessageCircle className="mr-2 h-5 w-5" />
              Chat on WhatsApp
            </Link>
          </Button>
        </div>
      </section>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-12 w-full">
        <TabsList className="grid w-full grid-cols-1 sm:w-auto sm:grid-cols-4">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
          ))}
        </TabsList>
        
        <TabsContent value="All" className="mt-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
                {allItems.map(renderCard)}
            </div>
        </TabsContent>

        <TabsContent value="Logo" className="mt-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
                {logos.map(renderCard)}
            </div>
        </TabsContent>

        <TabsContent value="Poster" className="mt-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
                {posters.map(renderCard)}
            </div>
        </TabsContent>

        <TabsContent value="Banner" className="mt-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                {banners.map(renderCard)}
            </div>
        </TabsContent>
      </Tabs>
      <div className="mt-16 text-center">
        <Button asChild size="lg">
          <Link href="https://wa.me/2203137203" target="_blank">
            <MessageCircle className="mr-2 h-5 w-5" />
            Chat on WhatsApp
          </Link>
        </Button>
      </div>
    </div>
    </div>
  );
}
