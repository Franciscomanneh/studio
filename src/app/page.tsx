import { Button } from '@/components/ui/button';
import { SERVICES } from '@/lib/data';
import { ArrowRight, Code, Smartphone, Bot } from 'lucide-react';
import Link from 'next/link';

const serviceIcons: { [key: string]: React.ElementType } = {
  'Web Development': Code,
  'App Development': Smartphone,
  'Chatbot Development': Bot,
};

export default function Home() {
  const services = SERVICES.slice(0, 3);
  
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
        <div className="relative space-y-12">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.title] || Code;
            const isOdd = index % 2 !== 0;

            return (
              <div key={service.title} className="relative">
                <div className={`grid items-center gap-12 md:grid-cols-2`}>
                  <div className={`space-y-4 ${isOdd ? 'md:order-2' : ''}`}>
                    <h3 className="font-headline text-2xl font-bold text-primary">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                  <div className={`flex items-center justify-center gap-4 ${isOdd ? 'md:order-1' : ''}`}>
                     <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-10 w-10" />
                    </div>
                    <span className="font-headline text-4xl font-bold">{service.title.split(' ')[0]}</span>
                  </div>
                </div>

                {index < services.length - 1 && (
                  <div
                    className={`absolute left-1/2 top-full -translate-x-1/2 md:top-1/2 ${
                      isOdd ? 'md:-translate-x-[200%]' : 'md:translate-x-[100%]'
                    }`}
                  >
                    <div className="relative h-32 w-px -translate-y-1/2 bg-primary/20 md:h-px md:w-64 md:translate-y-0">
                      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary/20 bg-background p-1 md:left-0 md:top-1/2">
                        <div className="h-2 w-2 rounded-full bg-primary"></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
