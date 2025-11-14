
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Share2, Users, Clock, Code, Rocket, Star, X, MessageCircle } from 'lucide-react';
import { TEAM_MEMBERS, HOW_I_WORK_STEPS, FAQS } from '@/lib/data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const posters = [
  { src: "https://drive.google.com/uc?export=download&id=1AIjxGnYhKVms8n-VTYWCs-qbGEhL8ih1", alt: "Poster 1" },
  { src: "https://drive.google.com/uc?export=download&id=1tGTes38JK4_nlDH0B5Fu7qYeopGZ2V_0", alt: "Poster 2" },
  { src: "https://drive.google.com/uc?export=download&id=1pzovmEhofPDHrmklRQWzsvi07WNousQW", alt: "Poster 3" },
  { src: "https://drive.google.com/uc?export=download&id=1XsUf6BZ5qijxnLVfIfxUoTmIoW9Zv0E7", alt: "Poster 4" },
  { src: "https://drive.google.com/uc?export=download&id=1FQYh_nvokMsxxhxW7-in1b5lI5rMnfCV", alt: "Poster 5" },
  { src: "https://drive.google.com/uc?export=download&id=1_QE4zm5rb9tYNBBqksIt_7mvQtgcK5-W", alt: "Poster 6" },
  { src: "https://drive.google.com/uc?export=download&id=1XByRT265eSj4WhfPZ2opCBWeNNHbLoC4", alt: "Poster 7" },
  { src: "https://drive.google.com/uc?export=download&id=1AJlWvnDbOsxyntmVVx6Iub49d9oUI-Ca", alt: "Poster 8" },
  { src: "https://drive.google.com/uc?export=download&id=1YoKUsXi0t8CZdhqO9tC-V0NRFwMBQHvd", alt: "Poster 9" },
  { src: "https://drive.google.com/uc?export=download&id=1d0vFnmpLrsA8B1CetF5NBIHPDd79G9lq", alt: "Poster 10" },
  { src: "https://drive.google.com/uc?export=download&id=1TABqLWz4Fw7BZGEK80aJj_nO92Wm68sK", alt: "Poster 11" },
  { src: "https://drive.google.com/uc?export=download&id=1vK2ZKTqLsiHsUW3Grv-AKZEFiuAk4B9O", alt: "Poster 12" },
  { src: "https://drive.google.com/uc?export=download&id=1m2iDZBPiVvm5MhtdX7cxb6KWfcZBss9E", alt: "Poster 13" },
  { src: "https://drive.google.com/uc?export=download&id=1cr8MDnQNVtKX4DTFOje9LAMTA0BLkCsB", alt: "Poster 14" },
  { src: "https://drive.google.com/uc?export=download&id=1N10Aop3eojSU191nSY70VUm3FfV63E6R", alt: "Poster 15" },
  { src: "https://drive.google.com/uc?export=download&id=1Ba0iq1lQGRXobbK7n87T0dJf80pJeKcD", alt: "Poster 16" },
  { src: "https://drive.google.com/uc?export=download&id=1glq-Jn3oqOus2Q6CeKD3pAJaYAkCS9kk", alt: "Poster 17" },
  { src: "https://drive.google.com/uc?export=download&id=1dlESpv444RISpgEc0KxE_0hujRCxRiFh", alt: "Poster 18" },
  { src: "https://drive.google.com/uc?export=download&id=1zmX14i6IzRQZpb7baRSzx7GhJN5o9pkA", alt: "Poster 19" }
];

const workProcessIcons: { [key: string]: React.ElementType } = {
  Consult: Users,
  Plan: Clock,
  Build: Code,
  Launch: Rocket,
  Support: Star,
};

const reviews = [
  {
    name: 'Isatou Manjang',
    role: 'Lead Marketer',
    review: 'Working with Francisco was a seamless experience. He transformed our marketing goals into a high-performing website that has dramatically improved our lead generation. His understanding of digital marketing and web development is a rare combination. The results speak for themselves.',
    avatar: 'https://picsum.photos/seed/rev1/100/100',
    rating: 5,
  },
  {
    name: 'Modoulamin Fatajo',
    role: 'CEO, Konko Group consultation ahencies',
    review: "Francisco's team delivered a digital solution that perfectly captured our brand's essence. Their strategic approach to both design and development was exceptional, resulting in a seamless user experience that has significantly boosted our client engagement. Their professionalism and commitment to quality are second to none. Highly recommended for any business looking to elevate their online presence.",
    avatar: 'https://picsum.photos/seed/rev2/100/100',
    rating: 5,
  },
  {
    name: 'Sajor Fatty',
    role: 'CEO at the salon',
    review: 'Our salon needed a fresh, modern online presence, and Francisco delivered beyond our expectations. He created a beautiful and easy-to-navigate website that our clients love. The booking system he implemented has been a game-changer for our business.',
    avatar: 'https://picsum.photos/seed/rev3/100/100',
    rating: 5,
  }
];

export default function PosterCatalogPage() {
    const heroBg = PlaceHolderImages.find((img) => img.id === 'hero-bg');
    const { toast } = useToast();
    const [likedItems, setLikedItems] = useState<Record<string, number>>({});

    useEffect(() => {
        const initialLikes = posters.reduce((acc, poster) => {
            acc[poster.src] = Math.floor(Math.random() * 50) + 10;
            return acc;
        }, {} as Record<string, number>);
        setLikedItems(initialLikes);
    }, []);

    const handleLike = (src: string) => {
        setLikedItems(prev => ({
            ...prev,
            [src]: (prev[src] || 0) + 1
        }));
    };

    const handleShare = async (src: string) => {
        const shareData = {
            title: 'Check out this poster design!',
            text: 'I found this amazing poster on Francisco M.\'s portfolio.',
            url: window.location.origin + `/branding/poster#${src}`,
        };
        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                throw new Error("Web Share API not supported");
            }
        } catch (error) {
            console.error('Error sharing:', error);
            // Fallback to clipboard
            try {
                await navigator.clipboard.writeText(shareData.url);
                toast({
                    title: "Link Copied!",
                    description: "The link to this poster has been copied to your clipboard.",
                });
            } catch (copyError) {
                 console.error('Error copying to clipboard:', copyError);
                 toast({
                    variant: 'destructive',
                    title: "Sharing Failed",
                    description: "Could not share or copy the link at this moment.",
                });
            }
        }
    };

  return (
    <div>
        <section id="hero-poster" className="relative py-24 text-center md:py-32">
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
                <Badge>Branding</Badge>
                <h1 className="mt-4 font-headline text-4xl font-bold md:text-6xl">
                    Poster Designs
                </h1>
                <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
                    Browse our portfolio of captivating poster designs for events, promotions, and campaigns.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                    <Button asChild size="lg">
                    <Link href="/contact">Design a Poster</Link>
                    </Button>
                </div>
            </div>
        </section>
    <div className="container py-12 md:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Poster Designs</h1>
        <p className="mt-2 text-3xl font-semibold text-primary">D150</p>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          A collection of our creative poster designs.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
        {posters.map((poster, index) => (
          <Dialog key={index}>
            <Card className="group relative overflow-hidden" id={poster.src}>
              <CardContent className="p-0">
                 <DialogTrigger asChild>
                    <Image
                        src={poster.src}
                        alt={poster.alt}
                        width={800}
                        height={1200}
                        className="aspect-[3/4] w-full object-contain transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                    />
                </DialogTrigger>
                <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="absolute bottom-4 right-4 flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="flex items-center gap-1 text-white text-sm font-bold rounded-full bg-black/30 p-1.5">
                        <Button size="icon" variant="ghost" className="rounded-full h-6 w-6 text-white hover:bg-transparent hover:text-red-500" onClick={() => handleLike(poster.src)}>
                            <Heart className={`h-5 w-5 fill-current`} />
                        </Button>
                        <span>{likedItems[poster.src] || 0}</span>
                    </div>
                    <Button size="icon" variant="secondary" className="rounded-full" onClick={() => handleShare(poster.src)}>
                        <Share2 className="h-5 w-5" />
                    </Button>
                </div>
              </CardContent>
            </Card>
            <DialogContent className="p-0 border-0 max-w-2xl bg-transparent shadow-none">
                <Image
                    src={poster.src}
                    alt={poster.alt}
                    width={800}
                    height={1200}
                    className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
                />
                 <DialogClose className="absolute -top-2 -right-2 rounded-full bg-background p-1 text-muted-foreground opacity-100 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
                    <X className="h-5 w-5" />
                    <span className="sr-only">Close</span>
                </DialogClose>
            </DialogContent>
          </Dialog>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Button asChild size="lg">
          <Link href="https://wa.me/2203137203" target="_blank">
            <MessageCircle className="mr-2 h-5 w-5" />
            Chat on WhatsApp
          </Link>
        </Button>
      </div>

      <section id="team" className="py-12 md:py-24 text-center">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">
            Meet the <span className="text-primary">Team</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            The passionate people behind the scenes making things happen.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <Card key={member.name} className="overflow-hidden text-center">
              <div className="bg-muted p-4">
                <Image
                  src={member.image.imageUrl}
                  alt={member.image.description}
                  data-ai-hint={member.image.imageHint}
                  width={200}
                  height={200}
                  className="mx-auto aspect-square rounded-full object-cover"
                />
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="font-headline text-xl font-bold">{member.name}</h3>
                <p className="text-primary">{member.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="how-i-work" className="py-12 md:py-24 text-center">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">How I Work</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            A proven process that ensures successful project delivery and client satisfaction.
          </p>
        </div>
        <div className="relative mt-12">
          <div className="absolute left-1/2 top-5 h-px w-full max-w-4xl -translate-x-1/2 bg-border"></div>
          <div className="relative mx-auto flex max-w-4xl justify-between">
            {HOW_I_WORK_STEPS.map((step, index) => (
              <div key={step.title} className="z-10 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                {index + 1}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-5">
          {HOW_I_WORK_STEPS.map((step) => {
            const Icon = workProcessIcons[step.title];
            return (
              <Card key={step.title} className="text-center">
                <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-headline text-xl font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
      
      <section id="faq" className="py-12 md:py-24 text-center">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">Frequently Asked Questions</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Common questions about working with me and my services.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg font-semibold">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground text-left">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section id="client-reviews" className="py-12 md:py-24 text-center">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">What My Clients Say</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Honest feedback from people I've had the pleasure to work with.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {reviews.map((review, index) => (
            <Card key={index} className="flex flex-col">
              <CardContent className="flex-1 p-6 text-center">
                <div className="flex items-center justify-center gap-4">
                  <Avatar>
                    <AvatarImage src={review.avatar} alt={review.name} />
                    <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{review.name}</h3>
                    <p className="text-sm text-muted-foreground">{review.role}</p>
                  </div>
                </div>
                <blockquote className="mt-4 border-l-2 border-primary pl-4 italic text-muted-foreground text-left">
                  {review.review}
                </blockquote>
              </CardContent>
              <div className="flex items-center justify-end p-6 pt-0">
                  <div className="flex items-center gap-1">
                      {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                      {Array.from({ length: 5 - review.rating }).map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-gray-300" />
                      ))}
                  </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline">
                <Link href="https://share.google/ScomtQlg39AY1ToBO" target="_blank">See All Reviews</Link>
            </Button>
        </div>
      </section>
      
    </div>
    </div>
  );
}
