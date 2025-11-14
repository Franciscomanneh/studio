
'use client';

import { Button } from '@/components/ui/button';
import { SERVICES, TEAM_MEMBERS, LOGOS, HOW_I_WORK_STEPS, BLOG_POSTS, PORTFOLIO_PROJECTS, FAQS, BRANDING_DEALS } from '@/lib/data';
import { ArrowRight, Code, Smartphone, Bot, Lightbulb, Briefcase, Download, Instagram, Linkedin, Dribbble, Github, Mouse, LifeBuoy, Smile, Banknote, Zap, Rocket, Palette, TrendingUp, ShieldCheck, Youtube, Facebook, Twitter, Layers, Users, Clock, Star, Filter, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useEffect, useState } from 'react';
import { Progress } from '@/components/ui/progress';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Input } from '@/components/ui/input';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useSearchParams } from 'next/navigation';

const workProcessIcons: { [key: string]: React.ElementType } = {
  Consult: Users,
  Plan: Clock,
  Build: Code,
  Launch: Rocket,
  Support: Star,
};

const serviceIcons: { [key:string]: React.ElementType } = {
  'Web Development': Code,
  'App Development': Smartphone,
  'Chatbot Development': Bot,
};

const stats = [
  {
    icon: LifeBuoy,
    value: '165',
    label: 'Support Given',
  },
  {
    icon: Smile,
    value: '54+',
    label: 'Clients Rating',
  },
  {
    icon: Banknote,
    value: '2,000',
    label: 'Money Saved',
  },
];

const features = [
    {
      icon: Zap,
      text: 'Professional Websites that Impress',
    },
    {
      icon: Rocket,
      text: 'Fast Delivery (7–10 days)',
    },
    {
      icon: Palette,
      text: 'Beautiful, Custom Designs',
    },
    {
      icon: TrendingUp,
      text: 'Optimized for Performance',
    },
    {
      icon: ShieldCheck,
      text: 'Dedicated Support & Maintenance',
    },
  ];

const animatedHeadlines = [
    'Web Development',
    'App Development',
    'Chatbot Building',
];

const serviceHighlights = [
    {
        icon: Code,
        title: 'Web Development',
        count: 50,
        color: 'bg-blue-500'
    },
    {
        icon: Smartphone,
        title: 'App Development',
        count: 21,
        color: 'bg-green-500'
    },
    {
        icon: Bot,
        title: 'ChatBot Building',
        count: 20,
        color: 'bg-purple-500'
    },
    {
        icon: Palette,
        title: 'Branding Designer',
        count: 130,
        color: 'bg-pink-500'
    }
];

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

function AnimatedCounter({ to }: { to: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count === to) return;
    const interval = setInterval(() => {
      setCount(prev => {
        if (prev < to) {
          return prev + 1;
        } else {
          clearInterval(interval);
          return to;
        }
      });
    }, 2000 / to); // Adjust timing for smoother animation

    return () => clearInterval(interval);
  }, [to, count]);

  return <span className="font-headline text-4xl font-bold">{count}+</span>;
}


export default function Home() {
  const [currentHeadline, setCurrentHeadline] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeadline((prev) => (prev + 1) % animatedHeadlines.length);
    }, 2000); // Change every 2 seconds
    return () => clearInterval(interval);
  }, []);

  const services = SERVICES.slice(0, 3);
  const profilePic = PlaceHolderImages.find((img) => img.id === 'profile-pic');
  const heroBg = PlaceHolderImages.find((img) => img.id === 'hero-bg');
  const youtubeThumbnail = PlaceHolderImages.find((img) => img.id === 'youtube-thumbnail');
  
  const webProjects = PORTFOLIO_PROJECTS.filter(p => p.category === 'web').slice(0, 3);
  const appProjects = PORTFOLIO_PROJECTS.filter(p => p.category === 'app').slice(0, 3);
  const chatbotProjects = PORTFOLIO_PROJECTS.filter(p => p.category === 'chatbot').slice(0, 3);

  const ProjectCard = ({ project }: { project: typeof PORTFOLIO_PROJECTS[0] }) => (
    <Card key={project.title} className="group flex flex-col overflow-hidden text-center">
        <CardHeader className="p-0 relative">
            <Link href={project.demoUrl} target="_blank">
                <Image
                    src={project.image.imageUrl}
                    alt={project.image.description}
                    data-ai-hint={project.image.imageHint}
                    width={600}
                    height={400}
                    className="aspect-video w-full object-cover"
                />
            </Link>
            {project.featured && <Badge className="absolute top-4 right-4">Featured</Badge>}
        </CardHeader>
        <CardContent className="flex-1 p-6 text-left">
            <h3 className="font-headline text-xl font-bold">{project.title}</h3>
            <p className="mt-2 text-muted-foreground">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
            </div>
        </CardContent>
        <CardFooter className="flex justify-between items-center">
          <Badge variant="outline" className="capitalize">{project.category.replace(/-/g, ' ')}</Badge>
          <Button asChild variant="link" className="p-0">
            <Link href={project.demoUrl} target="_blank">
              View <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardFooter>
    </Card>
  );
  
  const singleBrandingDeals = [
    {
      title: 'Logo Designs',
      description: 'Custom logos that capture the essence of your brand.',
      price: 'D100',
      category: 'Logo',
      image: {
        imageUrl: 'https://drive.google.com/uc?export=download&id=11llg-W90QQHjuuen8Udx3EydyHlJXAHH',
        description: 'Logo design example',
        imageHint: 'abstract logo',
      },
    },
    {
      title: 'Poster Designs',
      description: 'Professional posters for events and promotions.',
      price: 'D150',
      category: 'Poster',
      image: {
        imageUrl: 'https://drive.google.com/uc?export=download&id=1AIjxGnYhKVms8n-VTYWCs-qbGEhL8ih1',
        description: 'Poster design example',
        imageHint: 'event poster',
      },
    },
    {
      title: 'Banner Designs',
      description: 'Eye-catching banners for web and social media.',
      price: 'D250',
      category: 'Banner',
      image: {
        imageUrl: 'https://drive.google.com/uc?export=download&id=150pnPLY41mrzaZdtf_1jmaNhDBecrw7x',
        description: 'Banner design example',
        imageHint: 'tech banner',
      },
    },
  ];

  const logoAndPosterDeals = singleBrandingDeals.filter(d => d.category === 'Logo' || d.category === 'Poster');
  const bannerDeal = singleBrandingDeals.find(d => d.category === 'Banner');


  return (
    <div className="flex flex-col gap-16 py-12 md:gap-24 md:py-16">
       <section id="hero" className="container relative py-24 text-center md:py-32">
        {heroBg && (
          <Image
            src={heroBg.imageUrl}
            alt={heroBg.description}
            data-ai-hint={heroBg.imageHint}
            fill
            className="-z-10 object-cover opacity-20"
          />
        )}
        <div className="relative">
          <Badge className="px-4 py-1 text-base">Full-Stack Developer & Designer</Badge>
          <h1 className="mt-4 font-headline text-4xl font-bold md:text-6xl">
            Creating Digital Solutions with a Focus on{' '}
            <span className="text-primary">{animatedHeadlines[currentHeadline]}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
            I help businesses grow by building beautiful, functional, and scalable solutions for web, mobile, and AI.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/contact">Free Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/portfolio">My Work</Link>
            </Button>
          </div>
          <div className="mt-12 flex animate-bounce justify-center">
            <Link href="#about">
              <Mouse className="h-8 w-8 text-muted-foreground" />
              <span className="sr-only">Scroll down</span>
            </Link>
          </div>
        </div>
      </section>
      <section id="about" className="container text-center">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div>
            {profilePic && (
              <Image
                src={profilePic.imageUrl}
                alt={profilePic.description}
                data-ai-hint={profilePic.imageHint}
                width={500}
                height={600}
                className="rounded-lg object-cover shadow-lg"
              />
            )}
          </div>
          <div className="space-y-6 text-center">
            <h1 className="font-headline text-4xl font-bold md:text-5xl">
              About Me
            </h1>
            <p className="text-lg text-muted-foreground">
              I’m Francisco M., a passionate Web & App Developer and Branding Expert with over 8 years of professional experience and 4 years of learning in the digital space. I love creating clean, modern, and user-focused designs that bring ideas to life. Working with my dedicated and flexible team, I deliver high-quality, creative solutions that help brands grow and stand out.
            </p>

            <div className="flex items-center justify-center gap-4">
              <span className="font-semibold">Follow me on</span>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" asChild>
                  <Link href="#"><Dribbble /></Link>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <Link href="#"><Linkedin /></Link>
                </Button>
                 <Button variant="outline" size="icon" asChild>
                  <Link href="#"><Facebook /></Link>
                </Button>
                 <Button variant="outline" size="icon" asChild>
                  <Link href="#"><Twitter /></Link>
                </Button>
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/contact">Free Consultation</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/portfolio">See My Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      
      <section id="vision-mission" className="container text-center">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 p-8 text-primary-foreground shadow-lg">
            <div className="flex flex-col items-center gap-4 text-center md:flex-row md:items-start md:text-left">
              <Lightbulb className="h-8 w-8 shrink-0" />
              <div>
                <h3 className="mb-2 font-headline text-2xl font-bold">Vision</h3>
                <p className="opacity-90">
                  To be a trusted leader in web development, app creation, and branding, known for transforming ideas into impactful digital experiences while maintaining quality, flexibility, and client satisfaction.
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-gradient-to-br from-orange-400 to-pink-500 p-8 text-primary-foreground shadow-lg">
            <div className="flex flex-col items-center gap-4 text-center md:flex-row md:items-start md:text-left">
              <Briefcase className="h-8 w-8 shrink-0" />
              <div>
                <h3 className="mb-2 font-headline text-2xl font-bold">Mission</h3>
                <p className="opacity-90">
                  To create innovative, user-friendly digital solutions that help businesses and individuals grow, combining creativity, technology, and strategic design to deliver exceptional results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      

      <section id="what-i-do" className="container text-center">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">What I Do For You</h2>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <Card className="flex flex-col text-center">
            <CardContent className="flex flex-1 flex-col items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Code className="h-6 w-6" />
              </div>
              <h3 className="font-headline text-xl font-semibold">Web Development</h3>
              <p className="text-muted-foreground">I build modern, responsive, and user-friendly websites that help businesses establish a strong online presence and engage their audience effectively.</p>
            </CardContent>
            <CardFooter className="justify-center">
                <Button asChild variant="outline">
                  <Link href="/services">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
            </CardFooter>
          </Card>
          <Card className="flex flex-col text-center">
            <CardContent className="flex flex-1 flex-col items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Smartphone className="h-6 w-6" />
              </div>
              <h3 className="font-headline text-xl font-semibold">App Development</h3>
              <p className="text-muted-foreground">I create intuitive mobile and web apps designed for seamless performance and a smooth user experience across all devices.</p>
            </CardContent>
            <CardFooter className="justify-center">
                <Button asChild variant="outline">
                  <Link href="/services">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
            </CardFooter>
          </Card>
          <Card className="flex flex-col text-center">
            <CardContent className="flex flex-1 flex-col items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Bot className="h-6 w-6" />
              </div>
              <h3 className="font-headline text-xl font-semibold">Chatbot Development</h3>
              <p className="text-muted-foreground">I develop smart chatbots that automate communication, improve customer support, and enhance user interaction for businesses.</p>
            </CardContent>
            <CardFooter className="justify-center">
                <Button asChild variant="outline">
                  <Link href="/services">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
            </CardFooter>
          </Card>
          <Card className="flex flex-col text-center">
            <CardContent className="flex flex-1 flex-col items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Palette className="h-6 w-6" />
              </div>
              <h3 className="font-headline text-xl font-semibold">Branding</h3>
              <p className="text-muted-foreground">I craft unique brand identities, including logos, banners, posters, and stickers, that help businesses stand out and connect with their audience.</p>
            </CardContent>
            <CardFooter className="justify-center">
                <Button asChild variant="outline">
                  <Link href="/services">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      <section id="services-highlight" className="container text-center">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div className="flex flex-col items-center justify-center text-center">
            <p className="font-headline text-8xl font-bold">8</p>
            <p className="text-lg font-semibold">Years Of</p>
            <p className="text-lg font-semibold">Experience</p>
            <p className="text-lg font-semibold">Working</p>
          </div>
          <div className="space-y-6 md:col-span-2">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {serviceHighlights.map((service) => {
                  const Icon = service.icon;
                  return (
                    <Card key={service.title} className="group relative overflow-hidden text-center transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
                      <CardContent className="flex flex-col items-center gap-4 p-6">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-full text-white ${service.color} transition-colors duration-300 group-hover:bg-primary`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="font-headline text-xl font-semibold">{service.title}</h3>
                        <div className="flex items-baseline gap-2">
                            <AnimatedCounter to={service.count} />
                            <span className="text-muted-foreground">Completed</span>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
            </div>
          </div>
        </div>
      </section>

      <section id="team" className="container text-center">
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
              <CardContent className="p-6">
                <h3 className="font-headline text-xl font-bold">{member.name}</h3>
                <p className="text-primary">{member.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="how-i-work" className="container text-center">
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
                <CardContent className="flex flex-col items-center gap-4 p-6">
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
        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/contact">Free Consultation</Link>
          </Button>
        </div>
      </section>

       <section id="branding-deals" className="container text-center">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">Branding Deals</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Special offers on branding packages to give your business a creative boost.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {logoAndPosterDeals.map((deal: any) => (
              <Card key={deal.title} className="group flex flex-col overflow-hidden text-center">
                <CardHeader className="p-0 relative">
                    <Image
                      src={deal.image.imageUrl}
                      alt={deal.image.description}
                      data-ai-hint={deal.image.imageHint}
                      width={600}
                      height={400}
                      className="w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </CardHeader>
                <CardContent className="relative z-10 flex-1 p-6 text-left -mt-16 text-white">
                    <h3 className="font-headline text-xl font-bold">{deal.title}</h3>
                    <p className="text-sm opacity-90">{deal.description}</p>
                </CardContent>
                <CardFooter className="flex justify-between items-center bg-card p-6">
                  <p className="font-bold text-lg text-primary">{deal.price}</p>
                  <Button asChild variant="outline">
                    <Link href={`/branding?tab=${deal.category}`}>{`View Deal`}</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
        </div>
        {bannerDeal && (
          <div className="mt-8">
            <Card key={bannerDeal.title} className="group flex flex-col overflow-hidden text-center">
              <CardHeader className="p-0 relative">
                  <Image
                    src={bannerDeal.image.imageUrl}
                    alt={bannerDeal.image.description}
                    data-ai-hint={bannerDeal.image.imageHint}
                    width={1200}
                    height={400}
                    className="w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </CardHeader>
              <CardContent className="relative z-10 flex-1 p-6 text-left -mt-16 text-white">
                  <h3 className="font-headline text-xl font-bold">{bannerDeal.title}</h3>
                  <p className="text-sm opacity-90">{bannerDeal.description}</p>
              </CardContent>
              <CardFooter className="flex justify-between items-center bg-card p-6">
                <p className="font-bold text-lg text-primary">{bannerDeal.price}</p>
                <Button asChild variant="outline">
                  <Link href={`/branding?tab=${bannerDeal.category}`}>{`View Deal`}</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        )}
        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/branding">Explore Branding Deals</Link>
          </Button>
        </div>
      </section>

      <section id="portfolio" className="container text-center">
        <div className="space-y-12">
            <div>
                <h2 className="font-headline text-4xl font-bold">Website Demo</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                    A selection of my web projects, showcasing modern and responsive designs.
                </p>
                <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {webProjects.map((project) => (
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </div>
                 <div className="mt-8 text-center">
                    <Button asChild variant="outline">
                        <Link href="/portfolio">
                            View More <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>

            <div>
                <h2 className="font-headline text-4xl font-bold">App Demo</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                    Check out some of the mobile and web apps I've built.
                </p>
                <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {appProjects.map((project) => (
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </div>
                 <div className="mt-8 text-center">
                    <Button asChild variant="outline">
                        <Link href="/portfolio/app">
                            View More <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>

            <div>
                <h2 className="font-headline text-4xl font-bold">ChatBot Demo</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                    Examples of intelligent chatbots I've developed.
                </p>
                <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {chatbotProjects.map((project) => (
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </div>
                 <div className="mt-8 text-center">
                    <Button asChild variant="outline">
                        <Link href="/portfolio/chatbot">
                            View More <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/contact">Free Consultation</Link>
          </Button>
        </div>
      </section>


      <section id="why-choose-us" className="container py-12 md:py-24 text-center">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div className="space-y-6 text-center md:text-left">
            <h2 className="font-headline text-4xl font-bold">Why Choose Me?</h2>
            <p className="text-lg text-muted-foreground">
              I provide more than just a service; I deliver value that helps your business thrive. My plans are packed with features to ensure your success from day one.
            </p>
            <ul className="space-y-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <li key={index} className="flex items-center justify-center gap-3 md:justify-start">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-medium">{feature.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="flex items-center justify-center">
            <Card className="w-full max-w-md p-8 text-center bg-muted/20">
              <CardContent className="flex flex-col items-center gap-4">
                <h3 className="font-headline text-2xl font-bold">Ready to Launch Your Project?</h3>
                <p className="text-muted-foreground">
                  Let&apos;s turn your vision into reality. Get a free, no-pressure consultation to discuss your needs.
                </p>
                <Button asChild size="lg" className="mt-4 w-full bg-blue-600 text-white hover:bg-blue-700">
                  <Link href="/contact">
                    Start My Free Consultation
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="faq" className="container py-12 md:py-24 text-center">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">Frequently Asked Questions</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Here are some common questions I get. If you have others, feel free to reach out.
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

      <section id="people-worked-with" className="container py-12 md:py-24 text-center">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">People I've Worked With</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            I've had the pleasure of collaborating with a diverse range of clients and companies.
          </p>
        </div>
        <div className="relative mt-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {LOGOS.map((logo, index) => (
                <CarouselItem key={index} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/6">
                  <div className="p-1">
                    <div className="flex aspect-square items-center justify-center rounded-lg bg-card p-4 shadow-sm">
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        width={150}
                        height={150}
                        className="object-contain"
                      />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>
      
      <section id="client-reviews" className="container py-12 md:py-24 text-center">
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

      <section id="newsletter" className="container bg-primary/5 py-16 text-center">
        <div className="container">
          <h2 className="font-headline text-4xl font-bold">From My Blog</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Stay updated with my latest articles on web development, design, and AI.
          </p>
          <div className="mx-auto mt-8 flex max-w-md items-center space-x-2">
            <Input type="email" placeholder="Enter your email" className="flex-1" />
            <Button type="submit">Subscribe</Button>
          </div>
           <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Card key={post.slug} className="flex flex-col overflow-hidden text-left">
                <CardHeader className="p-0">
                  <Link href={`/blog/${post.slug}`}>
                    <Image
                      src={post.image.imageUrl}
                      alt={post.image.description}
                      data-ai-hint={post.image.imageHint}
                      width={600}
                      height={400}
                      className="aspect-video w-full object-cover"
                    />
                  </Link>
                </CardHeader>
                <CardContent className="flex-1 p-6">
                  <CardTitle className="font-headline text-xl">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </CardTitle>
                  <CardDescription className="mt-2">{post.description}</CardDescription>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="link" className="p-0">
                    <Link href={`/blog/${post.slug}`}>
                      Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="mt-12">
             <Button asChild size="lg" variant="outline">
                <Link href="/blog">Visit The Blog</Link>
             </Button>
          </div>
        </div>
      </section>

      <section id="youtube-channel" className="container pb-12 md:pb-24 text-center">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">
            Check out my <span className="text-red-600">YouTube</span> Channel
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Tutorials, tips, and insights on web development, design, and AI.
          </p>
        </div>
        <div className="mt-12">
          {youtubeThumbnail && (
            <Link href="#" target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-lg shadow-lg">
              <Image
                src={youtubeThumbnail.imageUrl}
                alt={youtubeThumbnail.description}
                data-ai-hint={youtubeThumbnail.imageHint}
                width={1280}
                height={720}
                className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          )}
        </div>
        <div className="mt-8 text-center">
          <Button asChild size="lg" className="bg-red-600 text-white hover:bg-red-700">
            <Link href="#" target="_blank" rel="noopener noreferrer">
              <Youtube className="mr-2 h-5 w-5" />
              Subscribe Now
            </Link>
          </Button>
        </div>
      </section>

    </div>
  );
}
