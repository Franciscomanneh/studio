
import { Button } from '@/components/ui/button';
import { Star } from 'lucide-react';
import Link from 'next/link';

export default function CtaSection() {
  return (
    <section className="bg-blue-600 text-white">
      <div className="container py-16 text-center">
        <h2 className="font-headline text-4xl font-bold">
          Ready to Start Your Project?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg opacity-90">
          Let's discuss your requirements and create a solution that drives your
          business forward.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
            <Link href="/contact">
              Free Consultation <Star className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 hover:text-white">
            <Link href="https://wa.me/2203137203" target="_blank">WhatsApp Me</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
