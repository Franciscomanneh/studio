
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Dribbble, Linkedin, Facebook, Twitter, Code, Briefcase, Star, ArrowRight, Youtube, Users, Clock, Rocket, Filter } from 'lucide-react';
import { TECHNICAL_SKILLS, TECH_STACK, MILESTONES, TEAM_MEMBERS, HOW_I_WORK_STEPS, FAQS, LOGOS } from '@/lib/data';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';


const workProcessIcons: { [key: string]: React.ElementType } = {
  Consult: Users,
  Plan: Clock,
  Build: Code,
  Launch: Rocket,
  Support: Star,
};

const reviews = [
  {
    name: 'Nathaniel Boima',
    role: 'Student',
    review: 'Seeing this truly inspires me and fuels my desire to continue learning and growing in the tech world. I had the great privilege of attending Francisco Manneh’s extra web development classes, and I must say, the experience had a profound impact on both my personal growth and academic journey. His unique teaching style, passion for technology, and deep understanding of the field have opened my eyes to new possibilities in web development and beyond. I now feel more motivated, focused, and determined to pursue a career in tech with even greater enthusiasm. Being mentored by someone as brilliant as Francisco Manneh is a blessing, and I genuinely wish to continue learning from tech geniuses like him. His influence has been a turning point in my educational path.',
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
    name: 'David Chen',
    role: 'Marketing Director, InnovateX',
    review: 'The new branding and website have significantly boosted our online presence. Their strategic approach to design and UX has made a real impact on our engagement metrics. Highly recommended!',
    avatar: 'https://picsum.photos/seed/rev3/100/100',
    rating: 5,
  }
];


export default function AboutPage() {
  const profilePic = PlaceHolderImages.find((img) => img.id === 'profile-pic');
  const heroBg = PlaceHolderImages.find((img) => img.id === 'hero-bg');

  return (
    <div>
        <section id="hero-about" className="relative py-24 text-center md:py-32">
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
                <Badge>About Me</Badge>
                <h1 className="mt-4 font-headline text-4xl font-bold md:text-6xl">
                    My Journey & Mission
                </h1>
                <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
                    Discover the story behind my work, the values that drive me, and the passion I bring to every project.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                    <Button asChild size="lg">
                    <Link href="/contact">Get In Touch</Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                    <Link href="/portfolio">View My Work</Link>
                    </Button>
                </div>
            </div>
        </section>
    <div className="container py-12 md:py-24">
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
      <section id="technical-skills" className="py-12 md:py-24 text-center">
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
                <CardTitle className="flex items-center justify-center gap-2 font-headline text-2xl">
                  <Code className="h-6 w-6" /> {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-left">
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

      <section id="tech-stack" className="pb-12 md:pb-24 text-center">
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

      <section id="journey" className="pb-12 md:pb-24 text-center">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">Journey &amp; Milestones</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            My professional journey and educational background that shaped my expertise.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2">
          <div className="text-left">
            <h3 className="mb-8 flex items-center justify-center gap-2 font-headline text-2xl font-semibold">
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
           <div className="text-left">
            <h3 className="mb-8 flex items-center justify-center gap-2 font-headline text-2xl font-semibold">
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
      <section id="cta" className="rounded-lg bg-blue-600 py-16 text-center text-white">
        <div className="container">
          <h2 className="font-headline text-4xl font-bold">Let's Work Together</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg opacity-90">
            Ready to bring your ideas to life? I'm excited to discuss your project and create something amazing together.
          </p>
          <Button asChild size="lg" className="mt-8 bg-white text-blue-600 hover:bg-gray-100">
            <Link href="/contact">
              Start Your Project <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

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

      <section id="faq" className="py-12 md:py-24 text-center">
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

      <section id="people-worked-with" className="py-12 md:py-24 text-center">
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
                <Link href="#" target="_blank">See All Reviews</Link>
            </Button>
        </div>
      </section>

    </div>
    </div>
  );
}
