'use client';

import { Button } from '@/components/ui/button';
import { SERVICES, TEAM_MEMBERS, LOGOS, EXPERTISE_SKILLS, HOW_I_WORK_STEPS, BLOG_POSTS, PORTFOLIO_PROJECTS, TECHNICAL_SKILLS, TECH_STACK, MILESTONES } from '@/lib/data';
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


const serviceIcons: { [key: string]: React.ElementType } = {
  'Web Development': Code,
  'App Development': Smartphone,
  'Chatbot Development': Bot,
};

const workProcessIcons: { [key: string]: React.ElementType } = {
  Consult: Users,
  Plan: Clock,
  Build: Code,
  Launch: Rocket,
  Support: Star,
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

const faqs = [
  {
    question: "What is the typical timeline for a project?",
    answer: "A typical website project takes between 2 to 4 weeks from start to finish. More complex projects like mobile apps or large-scale web applications can take longer. I provide a detailed timeline after our initial consultation."
  },
  {
    question: "How much does a new website or app cost?",
    answer: "The cost varies greatly depending on the project's scope and complexity. I offer a free consultation to discuss your specific needs and can provide a detailed quote afterward. My goal is to provide transparent pricing with no hidden fees."
  },
  {
    question: "Do you offer support after the project is launched?",
    answer: "Yes, I offer ongoing support and maintenance packages to ensure your website or app remains up-to-date, secure, and performs optimally. We can discuss a plan that fits your needs."
  },
  {
    question: "Can you work with my existing branding and design assets?",
    answer: "Absolutely! I can work with your existing brand guidelines, logos, and color schemes to ensure the new project is perfectly aligned with your brand identity."
  },
  {
    question: "What technologies do you specialize in?",
    answer: "I specialize in modern web technologies including React, Next.js, and TypeScript for front-end development, and Node.js with Firebase for the back-end. For mobile apps, I use React Native to build for both iOS and Android."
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
  
  return (
    <div className="flex flex-col gap-16 py-12 md:gap-24 md:py-16">
      <section id="about" className="container">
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
          <div className="space-y-6">
            <p className="font-medium uppercase text-muted-foreground">My Biography</p>
            <h1 className="font-headline text-4xl font-bold md:text-5xl">
              A Lead UI Designer & Web Developer Based In UK
            </h1>
            <p className="text-lg text-muted-foreground">
              I love Graphic design and Photography and have been working on my
              portfolio since 2016. I can give your business a new Creative start right
              away! Contact me and we will discuss your projects!
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div><span className="font-semibold">Name:</span> John Watson</div>
              <div><span className="font-semibold">From:</span> London, UK</div>
              <div><span className="font-semibold">Email:</span> example@mail.com</div>
              <div><span className="font-semibold">Phone:</span> +21 234 567 8901</div>
            </div>

            <div className="flex items-center gap-4">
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

            <div className="flex gap-4">
              <Button asChild size="lg">
                <Link href="/contact">Hire me</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#">Download CV</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="technical-skills" className="container">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">Technical Skills</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            My expertise spans across frontend, backend, mobile development, and AI integration.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {TECHNICAL_SKILLS.map((category) => (
            <Card key={category.title}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                  <Code className="h-6 w-6" /> {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="mt-1 h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="tech-stack" className="container">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">Tech Stack</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            The technologies and tools I use to build modern digital solutions.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {TECH_STACK.map((tech) => (
            <Card key={tech.name} className="flex flex-col items-center justify-center p-6 text-center">
              <Image src={tech.logo} alt={`${tech.name} logo`} width={40} height={40} className="h-10 w-10 object-contain" />
              <p className="mt-2 text-sm font-medium">{tech.name}</p>
            </Card>
          ))}
        </div>
      </section>

      <section id="journey" className="container">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">Journey &amp; Milestones</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            My professional journey and educational background that shaped my expertise.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2">
          <div>
            <h3 className="mb-8 flex items-center gap-2 font-headline text-2xl font-semibold">
              <Briefcase className="h-6 w-6" />
              Experience
            </h3>
            <div className="relative space-y-12 border-l-2 border-primary/20">
              <div className="absolute left-[-2px] top-0 h-full w-0.5 bg-primary"></div>
              {MILESTONES.experience.map((item, index) => (
                <div key={index} className="relative pl-8">
                  <div className="absolute -left-[9px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary">
                     <div className="h-2 w-2 rounded-full bg-primary-foreground"></div>
                  </div>
                  <p className="text-sm font-semibold text-primary">{item.date}</p>
                  <h4 className="font-headline text-xl font-bold">{item.title}</h4>
                  <p className="font-medium text-muted-foreground">{item.company}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
           <div>
            <h3 className="mb-8 flex items-center gap-2 font-headline text-2xl font-semibold">
              <Star className="h-6 w-6" />
              Education
            </h3>
            <div className="relative space-y-12 border-l-2 border-primary/20">
               <div className="absolute left-[-2px] top-0 h-full w-0.5 bg-primary"></div>
              {MILESTONES.education.map((item, index) => (
                <div key={index} className="relative pl-8">
                  <div className="absolute -left-[9px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary">
                    <div className="h-2 w-2 rounded-full bg-primary-foreground"></div>
                  </div>
                  <p className="text-sm font-semibold text-primary">{item.date}</p>
                  <h4 className="font-headline text-xl font-bold">{item.title}</h4>
                  <p className="font-medium text-muted-foreground">{item.company}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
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
              <p className="text-muted-foreground">Sed ut perspiciatis unde omnis iste natus error sit voluptatem.</p>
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
              <p className="text-muted-foreground">Sed ut perspiciatis unde omnis iste natus error sit voluptatem.</p>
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
              <h3 className="font-headline text-xl font-semibold">Chatbot Building</h3>
              <p className="text-muted-foreground">Sed ut perspiciatis unde omnis iste natus error sit voluptatem.</p>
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
              <p className="text-muted-foreground">Sed ut perspiciatis unde omnis iste natus error sit voluptatem.</p>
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

      <section id="expertise" className="container">
        <div className="text-center">
          
          <h2 className="font-headline text-4xl font-bold">My Expertise Area</h2>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
          {EXPERTISE_SKILLS.map((skill) => (
            <div key={skill.name}>
              <div className="mb-2 flex items-center justify-between">
                <span className="font-medium">{skill.name}</span>
                <span className="text-sm font-medium">{skill.level}%</span>
              </div>
              <Progress value={skill.level} color={skill.color} />
            </div>
          ))}
        </div>
      </section>

      <section id="services-highlight" className="container">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div className="flex flex-col items-center justify-center text-center md:items-start md:text-left">
            <p className="font-headline text-8xl font-bold">8</p>
            <p className="text-lg font-semibold">Years Of</p>
            <p className="text-lg font-semibold">Experience</p>
            <p className="text-lg font-semibold">Working</p>
          </div>
          <div className="space-y-6 md:col-span-2">
            <h2 className="font-headline text-4xl font-bold">
              I'm a designer &amp; developer with a passion for creating beautiful and functional web, mobile, and AI solutions.
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {serviceHighlights.map((service) => {
                  const Icon = service.icon;
                  return (
                    <Card key={service.title} className="group relative overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
                      <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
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

      <section id="how-i-work" className="container">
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

      <section id="portfolio" className="container">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">My Portfolio</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            A selection of my work, showcasing my skills in creating digital solutions.
          </p>
        </div>

        <div className="mt-8 flex justify-center gap-2">
            <Button variant="outline"><Filter className="mr-2 h-4 w-4" /> All</Button>
            <Button variant="ghost">Web</Button>
            <Button variant="ghost">App</Button>
            <Button variant="ghost">AI</Button>
            <Button variant="ghost">Branding</Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_PROJECTS.map((project) => (
            <Card key={project.title} className="group flex flex-col overflow-hidden">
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
                <CardContent className="flex-1 p-6">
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
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
            </Card>
          ))}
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

      <section id="faq" className="container py-12 md:py-24">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">Frequently Asked Questions</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Here are some common questions I get. If you have others, feel free to reach out.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg font-semibold">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section id="people-worked-with" className="container py-12 md:py-24">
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

    </div>
  );
}
