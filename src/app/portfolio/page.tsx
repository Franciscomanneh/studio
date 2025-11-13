
'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { PORTFOLIO_PROJECTS } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const categories = ['All', 'Web', 'App', 'Chatbots'];

export default function PortfolioPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const [activeTab, setActiveTab] = useState(initialCategory);

  useEffect(() => {
    const category = searchParams.get('category');
    if (category && categories.includes(category)) {
      setActiveTab(category);
    }
  }, [searchParams]);
  
  const allProjects = PORTFOLIO_PROJECTS;
  const webProjects = PORTFOLIO_PROJECTS.filter(p => p.category === 'web');
  const appProjects = PORTFOLIO_PROJECTS.filter(p => p.category === 'app');
  const chatbotProjects = PORTFOLIO_PROJECTS.filter(p => p.category === 'ai' || p.category === 'chatbot');
  const brandingProjects = PORTFOLIO_PROJECTS.filter(p => p.category === 'branding');
  const heroBg = PlaceHolderImages.find((img) => img.id === 'hero-bg');

  const categoryMap: { [key: string]: typeof allProjects } = {
    'All': allProjects,
    'Web': webProjects,
    'App': appProjects,
    'Chatbots': chatbotProjects,
    'Branding': brandingProjects,
  }

  return (
    <div>
        <section id="hero-portfolio" className="relative py-24 text-center md:py-32">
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
                <Badge>My Work</Badge>
                <h1 className="mt-4 font-headline text-4xl font-bold md:text-6xl">
                    Digital Solutions Showcase
                </h1>
                <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
                    Explore a selection of my projects, from web and mobile apps to AI chatbots and branding.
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
        <h1 className="font-headline text-4xl font-bold md:text-5xl">My Portfolio</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          A selection of my work, showcasing my skills in creating digital solutions.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-12 w-full">
        <TabsList className="grid w-full grid-cols-1 sm:w-auto sm:grid-cols-4">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
          ))}
        </TabsList>
        {categories.map((category) => (
          <TabsContent key={category} value={category} className="mt-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {(categoryMap[category] || []).map((project) => (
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
          </TabsContent>
        ))}
      </Tabs>
    </div>
    </div>
  );
}
