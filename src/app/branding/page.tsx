import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { BRANDING_DEALS } from '@/lib/data';

export default function BrandingPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Branding Deals</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Affordable packages to build a strong and cohesive brand identity.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {BRANDING_DEALS.map((deal) => (
          <Card key={deal.title} className="flex flex-col overflow-hidden">
            <CardHeader className="p-0">
              <Image
                src={deal.image.imageUrl}
                alt={deal.image.description}
                data-ai-hint={deal.image.imageHint}
                width={600}
                height={400}
                className="aspect-[3/2] w-full object-cover"
              />
            </CardHeader>
            <div className="flex flex-1 flex-col p-6">
              <CardTitle className="font-headline text-xl">{deal.title}</CardTitle>
              <CardDescription className="mt-2 flex-1">{deal.description}</CardDescription>
              <div className="mt-4 flex items-end justify-between">
                <p className="text-2xl font-bold text-primary">{deal.price}</p>
                <Button asChild className="bg-accent hover:bg-accent/90">
                  <Link href="/contact">Consult Me</Link>
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
