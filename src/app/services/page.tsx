import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { SERVICES } from '@/lib/data';
import { Monitor, Smartphone, Bot, Palette, ArrowRight } from 'lucide-react';

const serviceIcons: { [key: string]: React.ElementType } = {
  'Web Development': Monitor,
  'App Development': Smartphone,
  'Chatbot Development': Bot,
  'Branding': Palette,
};

export default function ServicesPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">My Services</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          From concept to launch, I offer a range of services to bring your digital vision to life.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2">
        {SERVICES.map((service) => {
          const Icon = serviceIcons[service.title] || Monitor;
          return (
            <Card key={service.title} className="flex flex-col">
              <CardHeader className="flex-row items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                  <CardDescription>{service.shortDescription}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
              <CardFooter>
                <Button asChild variant="outline">
                  <Link href={service.link}>
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
