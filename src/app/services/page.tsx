
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { SERVICES, HOW_I_WORK_STEPS, FAQS, PORTFOLIO_PROJECTS, LOGOS, BRANDING_DEALS } from '@/lib/data';
import { Monitor, Smartphone, Bot, Palette, ArrowRight, Globe, Check, DollarSign, Calendar, Users, Rocket, Code, Clock, Star, MessageCircle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

const serviceIcons: { [key: string]: React.ElementType } = {
  'Web Development': Monitor,
  'App Development': Smartphone,
  'Chatbot Development': Bot,
  'Branding': Palette,
};

const detailedServices = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Responsive websites, e-commerce platforms, and landing pages built with modem technologies.",
    keyFeatures: [
      "Responsive design that works on all devices",
      "Fast loading times and optimized performance",
      "SEO-friendly structure and implementation",
    ],
    priceRange: "2500 - 5000",
    timeline: "1-2 weeks",
    idealFor: "Businesses, startups, e-commerce stores",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Cross-platform mobile applications using React Native and Flutter for iOS and Android.",
    keyFeatures: [
      "Native performance on iOS and Android",
      "Intuitive user interface design",
      "Push notifications and real-time updates",
    ],
    priceRange: "7000 - 12000",
    timeline: "3-6 weeks",
    idealFor: "Startups, established businesses, MVPs",
  },
  {
    icon: Bot,
    title: "Chatbots & AI Solutions",
    description: "Intelligent chatbots and AI-powered assistants for customer support and automation.",
    keyFeatures: [
      "GPT-powered conversational AI",
      "Multi-platform integration (WhatsApp, Telegram, Web)",
      "Custom training on your data",
    ],
    priceRange: "3000 - 5000",
    timeline: "2-4 weeks",
    idealFor: "Customer service, e-commerce, healthcare",
  },
  {
    icon: Palette,
    title: "Branding & Design",
    description: "Complete brand identity systems, logos, and design assets for digital and print.",
    keyFeatures: [
      "Logo design and brand identity",
      "Brand guidelines and style guides",
      "Business cards and stationery",
    ],
    priceRange: "300 - 500",
    timeline: "1 week",
    idealFor: "New businesses, rebranding, startups",
  },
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

const serviceImages: { [key: string]: string | undefined } = {
  'Web Development': PORTFOLIO_PROJECTS.find(p => p.category === 'web')?.image.imageUrl,
  'App Development': PORTFOLIO_PROJECTS.find(p => p.category === 'app')?.image.imageUrl,
  'Chatbot Development': PORTFOLIO_PROJECTS.find(p => p.category === 'chatbot')?.image.imageUrl,
  'Branding': BRANDING_DEALS.find(d => d.title === 'Logo Designs')?.image.imageUrl,
};

export default function ServicesPage() {
    const heroBg = PlaceHolderImages.find((img) => img.id === 'hero-bg');
  return (
    <div>
        <section id="hero-services" className="relative py-24 text-center md:py-32">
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
                <Badge>Our Services</Badge>
                <h1 className="mt-4 font-headline text-4xl font-bold md:text-6xl">
                    Digital Solutions to Fuel Your Growth
                </h1>
                <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
                    From web development to AI-powered chatbots, we provide the expertise to bring your vision to life.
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
    <div className="container py-12 md:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">My Services</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          From concept to launch, I offer a range of services to bring your digital vision to life.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        {SERVICES.map((service) => {
          const imageUrl = serviceImages[service.title];
          return (
            <Card key={service.title} className="flex flex-col overflow-hidden text-center">
              {imageUrl && (
                <div className="relative h-48 w-full">
                  <Image
                    src={imageUrl}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                <CardDescription>{service.shortDescription}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 text-center">
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
              <CardFooter className="justify-center">
                <Button asChild size="lg">
                  <Link href="/contact">Book Free Consultation</Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      <section id="what-i-can-build" className="py-12 md:py-24 text-center">
        <div className="text-center">
            <h2 className="font-headline text-4xl font-bold">Service Overview</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Comprehensive digital solutions tailored to your business needs and goals.
            </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {detailedServices.map((service, index) => {
                const Icon = service.icon;
                return (
                <Card key={index} className="flex flex-col text-center">
                    <CardHeader className="flex-row items-start gap-4 justify-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Icon className="h-8 w-8" />
                        </div>
                        <div>
                            <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                            <CardDescription>{service.description}</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-1 space-y-6">
                        <div>
                            <h4 className="font-semibold mb-2">Key Features</h4>
                            <ul className="space-y-2 text-muted-foreground">
                                {service.keyFeatures.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-2 justify-center">
                                        <Check className="h-4 w-4 mt-1 text-green-500 flex-shrink-0" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                            <div>
                                <h4 className="font-semibold mb-1 flex items-center justify-center gap-1"><DollarSign className="h-4 w-4" /> Price Range</h4>
                                <p className="text-muted-foreground">D{service.priceRange}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-1 flex items-center justify-center gap-1"><Calendar className="h-4 w-4" /> Timeline</h4>
                                <p className="text-muted-foreground">{service.timeline}</p>
                            </div>
                             <div>
                                <h4 className="font-semibold mb-1 flex items-center justify-center gap-1"><Users className="h-4 w-4" /> Ideal For</h4>
                                <p className="text-muted-foreground">{service.idealFor}</p>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="justify-center">
                        <Button asChild>
                            <Link href="/contact">Get Started</Link>
                        </Button>
                    </CardFooter>
                </Card>
                );
            })}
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

      <section id="people-worked-with" className="py-12 md:py-24 text-center">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">People I've Worked With</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            I've had the pleasure of collaborating with a diverse range of clients and companies.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {LOGOS.map((logo, index) => (
            <div key={index} className="flex justify-center p-4">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={150}
                height={150}
                className="object-contain"
              />
            </div>
          ))}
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

    