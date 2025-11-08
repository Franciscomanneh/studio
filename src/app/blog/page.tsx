
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BLOG_POSTS } from '@/lib/data';
import { ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

export default function BlogPage() {
    const heroBg = PlaceHolderImages.find((img) => img.id === 'hero-bg');
  return (
    <div>
      <section id="hero-blog" className="relative py-24 text-center md:py-32">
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
          <Badge>My Blog</Badge>
          <h1 className="mt-4 font-headline text-4xl font-bold md:text-6xl">
            Insights & Ideas
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
            Explore my latest articles on technology, design, and development.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="#blog-posts">Start Reading</Link>
            </Button>
          </div>
        </div>
      </section>
      <div id="blog-posts" className="container py-12 md:py-24 text-center">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold md:text-5xl">My Blog</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Thoughts on technology, development, and everything in between.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <Card key={post.slug} className="flex flex-col overflow-hidden text-center">
              <CardHeader className="p-0">
                <Link href={`/blog/${post.slug}`}>
                  <Image
                    src={post.image.imageUrl}
                    alt={post.image.description}
                    data-ai-hint={post.image.imageHint}
                    width={600}
                    height={400}
                    className="aspect-video w-full object-cover"
                  />
                </Link>
              </CardHeader>
              <CardContent className="flex-1 p-6 text-left">
                <CardTitle className="font-headline text-xl text-center">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </CardTitle>
                <CardDescription className="mt-2 text-center">{post.description}</CardDescription>
              </CardContent>
              <CardFooter className="justify-center text-center">
                <Button asChild variant="link" className="p-0">
                  <Link href={`/blog/${post.slug}`}>
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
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
