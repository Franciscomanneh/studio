import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { PORTFOLIO_PROJECTS } from '@/lib/data';

const categories = ['Web Development', 'App Development', 'Chatbot Development'];

export default function PortfolioPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">My Portfolio</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          A selection of my work, showcasing my skills in creating digital solutions.
        </p>
      </div>

      <Tabs defaultValue="Web Development" className="mt-12 w-full">
        <TabsList className="grid w-full grid-cols-1 sm:w-auto sm:grid-cols-3">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
          ))}
        </TabsList>
        {categories.map((category) => (
          <TabsContent key={category} value={category} className="mt-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {PORTFOLIO_PROJECTS.filter((p) => p.category === category).map((project) => (
                <Card key={project.title} className="overflow-hidden">
                  <CardHeader className="p-0">
                    <Image
                      src={project.image.imageUrl}
                      alt={project.image.description}
                      data-ai-hint={project.image.imageHint}
                      width={600}
                      height={400}
                      className="aspect-video w-full object-cover"
                    />
                  </CardHeader>
                  <CardContent className="p-6">
                    <CardTitle className="font-headline text-xl">{project.title}</CardTitle>
                    <p className="mt-2 text-muted-foreground">{project.description}</p>
                  </CardContent>
                  <CardFooter>
                    <Button asChild variant="outline">
                      <Link href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        View Demo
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
  );
}
