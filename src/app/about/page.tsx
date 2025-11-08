import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Dribbble, Linkedin, Facebook, Twitter, Code, Briefcase, Star, ArrowRight } from 'lucide-react';
import { TECHNICAL_SKILLS, TECH_STACK, MILESTONES } from '@/lib/data';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export default function AboutPage() {
  const profilePic = PlaceHolderImages.find((img) => img.id === 'profile-pic');

  return (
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
      <section id="technical-skills" className="container py-12 md:py-24">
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

      <section id="tech-stack" className="container pb-12 md:pb-24">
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

      <section id="journey" className="container pb-12 md:pb-24">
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
    </div>
  );
}
