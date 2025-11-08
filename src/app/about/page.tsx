import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Dribbble, Linkedin, Facebook, Twitter, Code } from 'lucide-react';
import { TECHNICAL_SKILLS } from '@/lib/data';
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
    </div>
  );
}
