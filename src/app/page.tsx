'use client';

import { Button } from '@/components/ui/button';
import { SERVICES, TEAM_MEMBERS, LOGOS } from '@/lib/data';
import { ArrowRight, Code, Smartphone, Bot, Lightbulb, Briefcase, Download, Instagram, Linkedin, Dribbble, Github, Mouse, LifeBuoy, Smile, Banknote, Zap, Rocket, Palette, TrendingUp, ShieldCheck, Youtube, Facebook, Twitter, Layers } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { useEffect, useState } from 'react';

const serviceIcons: { [key: string]: React.ElementType } = {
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
  
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <section
        id="hero"
        className="relative min-h-[70vh] py-24 md:py-32"
      >
        {heroBg && (
            <Image
              src={heroBg.imageUrl}
              alt={heroBg.description}
              data-ai-hint={heroBg.imageHint}
              fill
              className="object-cover object-center"
              priority
            />
        )}
        <div className="absolute inset-0 bg-background/70 backdrop-blur-sm"></div>
        <div className="container relative grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="flex flex-col items-center gap-6 text-center md:items-start md:text-left">
                <p className="text-lg font-medium">Hi, I'm Victor Aremo</p>
                <div className="relative h-20 w-full">
                  {animatedHeadlines.map((text, index) => (
                     <h1
                      key={index}
                      className="absolute w-full text-center md:text-left transition-opacity duration-1000 ease-in-out font-headline text-5xl font-bold tracking-tighter text-transparent [-webkit-text-stroke:2px_hsl(var(--foreground))] md:text-5xl"
                      style={{ opacity: index === currentHeadline ? 1 : 0 }}
                    >
                      {text}
                    </h1>
                  ))}
                </div>
                <p className="max-w-xl text-lg text-muted-foreground">
                I specialize in creating stunning websites, intuitive mobile apps, intelligent chatbots, and memorable branding.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg">
                    <Link href="/contact">
                    Hire Me
                    </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                    <Link href="/portfolio">
                    My Portfolio
                    </Link>
                </Button>
                </div>
            </div>
            <div className="relative hidden items-center justify-center md:flex">
              {profilePic && (
                <Image
                  src={profilePic.imageUrl}
                  alt={profilePic.description}
                  data-ai-hint={profilePic.imageHint}
                  width={400}
                  height={500}
                  className="rounded-lg object-cover shadow-lg"
                />
              )}
            </div>
        </div>
      </section>

      <section id="vision-mission" className="container">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-lg bg-gradient-to-br from-orange-400 to-orange-500 p-8 text-primary-foreground shadow-lg">
            <div className="flex items-start gap-4">
              <Lightbulb className="h-8 w-8 shrink-0" />
              <div>
                <h3 className="mb-2 font-headline text-2xl font-bold">Our Vision</h3>
                <p className="opacity-90">
                  We strive to maintain a close long-term relationship with existing as well as potential clients in quest for innovative prospects.
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-gradient-to-br from-orange-400 to-orange-500 p-8 text-primary-foreground shadow-lg">
            <div className="flex items-start gap-4">
              <Briefcase className="h-8 w-8 shrink-0" />
              <div>
                <h3 className="mb-2 font-headline text-2xl font-bold">Our Mission</h3>
                <p className="opacity-90">
                  Support businesses in helping their motive to grow digitally. We acquire, contrivance, and deliver as promised.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about-me" className="container">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div className="md:col-span-1">
            {profilePic && (
              <Image
                src={profilePic.imageUrl}
                alt={profilePic.description}
                data-ai-hint={profilePic.imageHint}
                width={400}
                height={500}
                className="w-full rounded-lg object-cover shadow-lg"
              />
            )}
          </div>
          <div className="space-y-6 md:col-span-2">
            <p className="font-semibold uppercase tracking-widest text-primary">My Biography</p>
            <h2 className="font-headline text-4xl font-bold">
              A Lead UI Designer & Web Developer Based In UK
            </h2>
            <p className="text-lg text-muted-foreground">
              I love Graphic design and Photography and have been working on my portfolio since 2016. I Can give your business a new Creative start right away! Contact me and we will discuss your projects!
            </p>
            <div className="grid grid-cols-1 gap-y-4 gap-x-8 border-t border-border pt-6 sm:grid-cols-2">
              <div>
                <span className="font-bold">Name:</span> John Watson
              </div>
              <div>
                <span className="font-bold">From:</span> London, UK
              </div>
              <div>
                <span className="font-bold">Email:</span> <a href="mailto:example@mail.com" className="text-primary hover:underline">example@mail.com</a>
              </div>
               <div>
                <span className="font-bold">Phone:</span> +21 234 567 8901
              </div>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
               <div className="flex items-center gap-2">
                <span className="font-bold">Follow me on:</span>
                <Button variant="ghost" size="icon" asChild>
                  <Link href="#" aria-label="Behance"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h7.5v4H4zM4 12h8.5v4H4zM11.5 16H16v-4h-4.5zM16 4h4v4h-4z"></path></svg></Link>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <Link href="#" aria-label="LinkedIn"><Linkedin className="h-5 w-5" /></Link>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <Link href="#" aria-label="Facebook"><Facebook className="h-5 w-5" /></Link>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5" /></Link>
                </Button>
              </div>
              <div className="flex grow gap-4 sm:justify-end">
                <Button asChild size="lg">
                  <Link href="/contact">Hire Me</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="#">Download CV <Download className="ml-2 h-5 w-5" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services-highlight" className="container">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div className="flex flex-col items-center justify-center text-center md:items-start md:text-left">
            <p className="font-headline text-8xl font-bold">22</p>
            <p className="text-lg font-semibold">Years Of</p>
            <p className="text-lg font-semibold">Experience</p>
            <p className="text-lg font-semibold">Working</p>
          </div>
          <div className="space-y-6 md:col-span-2">
            <h2 className="font-headline text-4xl font-bold">
              I'm a designer & developer with a passion for web design
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <Card className="bg-foreground text-background">
                <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500 text-white">
                    <Lightbulb className="h-6 w-6" />
                  </div>
                  <h3 className="font-headline text-xl font-semibold">Creative Design</h3>
                  <Link href="#" className="flex items-center text-sm hover:underline">
                    Explore More <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                   <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500 text-white">
                    <Code className="h-6 w-6" />
                  </div>
                  <h3 className="font-headline text-xl font-semibold">Web Design</h3>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                   <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500 text-white">
                    <Layers className="h-6 w-6" />
                  </div>
                  <h3 className="font-headline text-xl font-semibold">Brand Identity</h3>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section id="cta" className="container">
        <div className="rounded-lg bg-gray-800 p-8 text-center text-white shadow-lg md:p-12">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            Start launch your Website with <span className="text-orange-400">AdeQuate</span> Today & Elevate your Company or Business into the Thriving Digital Landscape.
          </h2>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:opacity-90">
              <Link href="/contact">
                Contact Us
              </Link>
            </Button>
          </div>
          <p className="mt-6 text-sm text-cyan-300">
            Simplifying &quot;Creative Cloud & Digital Solutions&quot; In The Gambia
          </p>
        </div>
      </section>

      <section id="about" className="container">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <h2 className="font-headline text-4xl font-bold">
              About <span className="text-primary">Victor</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              I&apos;m a developer and designer building web apps, mobile apps, and AI-driven tools. I focus on clean UX, reliable code, and measurable results.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg">
                <Link href="#">
                  Download CV <Download className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Get In Touch</Link>
              </Button>
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            {profilePic && (
              <Image
                src={profilePic.imageUrl}
                alt={profilePic.description}
                data-ai-hint={profilePic.imageHint}
                width={400}
                height={400}
                className="rounded-lg object-cover shadow-lg"
              />
            )}
          </div>
        </div>
      </section>

      <section id="team" className="container">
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
      
       <section id="stats" className="bg-teal-600 py-12 text-white">
        <div className="container">
          <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex flex-col items-center gap-2">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
                    <Icon className="h-8 w-8" />
                  </div>
                  <p className="font-headline text-4xl font-bold">{stat.value}</p>
                  <p className="text-sm opacity-90">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="branding" className="container">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">Branding</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            A glimpse of our creative branding work for various clients.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {LOGOS.slice(0, 12).map((logo, index) => (
            <div key={index} className="flex items-center justify-center rounded-lg bg-card p-4 shadow-sm">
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
        <div className="mt-8 text-center">
          <Button asChild>
            <Link href="/branding">View All Branding</Link>
          </Button>
        </div>
      </section>

      <section id="why-choose-us" className="container py-12 md:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <h2 className="font-headline text-4xl font-bold">Why Choose Me?</h2>
            <p className="text-lg text-muted-foreground">
              I provide more than just a service; I deliver value that helps your business thrive. My plans are packed with features to ensure your success from day one.
            </p>
            <ul className="space-y-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <li key={index} className="flex items-center gap-3">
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
            <Card className="w-full max-w-md p-8 text-center">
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

      <section id="youtube-channel" className="container pb-12 md:pb-24">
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
