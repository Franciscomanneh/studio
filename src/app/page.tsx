import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SERVICES } from '@/lib/data';
import { ArrowRight, Code, Smartphone, Bot } from 'lucide-react';
import Link from 'next/link';

const serviceIcons: { [key: string]: React.ElementType } = {
  'Web Development': Code,
  'App Development': Smartphone,
  'Chatbot Development': Bot,
};

export default function Home() {
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <section
        id="hero"
        className="container flex flex-col items-center gap-6 pt-24 text-center md:pt-32"
      >
        <h1 className="font-headline text-4xl font-bold md:text-6xl lg:text-7xl">
          Hi, I&apos;m Francisco M.
        </h1>
        <h2 className="font-headline text-3xl font-medium text-primary md:text-5xl">
          Web, App & Chatbot Developer
        </h2>
        <p className="max-w-3xl text-lg text-muted-foreground">
          I specialize in creating modern, responsive, and user-friendly digital experiences. From sleek websites to intelligent chatbots, I build solutions that drive results.
        </p>
        <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
          <Link href="/portfolio">
            See My Work <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </section>

      <section id="services-highlight" className="container">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {SERVICES.slice(0, 3).map((service) => {
            const Icon = serviceIcons[service.title] || Code;
            return (
              <Card key={service.title} className="flex flex-col text-center">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-muted-foreground">{service.shortDescription}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
