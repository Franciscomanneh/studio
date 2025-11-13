'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PORTFOLIO_PROJECTS } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function ChatbotPortfolioPage() {
  const chatbotProjects = PORTFOLIO_PROJECTS.filter(p => p.category === 'chatbot');
  const heroBg = PlaceHolderImages.find((img) => img.id === 'hero-bg');

  return (
    <div>
        <section id="hero-portfolio-chatbot" className="relative py-24 text-center md:py-32">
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
                <Badge>Chatbot Development</Badge>
                <h1 className="mt-4 font-headline text-4xl font-bold md:text-6xl">
                    Smart Chatbots for Your Business
                </h1>
                <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
                    We design intelligent chatbots to automate support, engage users, and improve customer satisfaction.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                    <Button asChild size="lg">
                    <Link href="#portfolio-gallery">View Gallery</Link>
                    </Button>
                </div>
            </div>
        </section>
    <div id="portfolio-gallery" className="container py-12 md:py-24 text-center">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Chatbot Projects</h1>
        <Alert className="mt-4 bg-yellow-100 border-yellow-300 text-yellow-800 dark:bg-yellow-900/30 dark:border-yellow-700/50 dark:text-yellow-300">
            <AlertDescription className="text-center font-medium">
            ⚠️ This is a demo version. Some answers or actions may not be functional.
            </AlertDescription>
        </Alert>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {chatbotProjects.map((project) => (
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
        ))}
      </div>
    </div>
    </div>
  );
}
