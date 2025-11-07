import { notFound } from 'next/navigation';
import Image from 'next/image';
import { BLOG_POSTS } from '@/lib/data';

type BlogPostPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container max-w-4xl py-12 md:py-24">
      <div className="space-y-4 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">{post.title}</h1>
        <p className="text-muted-foreground">{post.description}</p>
      </div>

      <div className="my-8 overflow-hidden rounded-lg">
        <Image
          src={post.image.imageUrl}
          alt={post.image.description}
          data-ai-hint={post.image.imageHint}
          width={1200}
          height={630}
          className="aspect-video w-full object-cover"
        />
      </div>

      <div
        className="prose prose-lg mx-auto max-w-none dark:prose-invert"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}
