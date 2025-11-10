
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

export default function CookiesPage() {
  const heroBg = PlaceHolderImages.find((img) => img.id === 'hero-bg');

  return (
    <div>
      <section id="hero-cookies" className="relative py-24 text-center md:py-32">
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
          <Badge>Legal</Badge>
          <h1 className="mt-4 font-headline text-4xl font-bold md:text-6xl">
            Cookie Policy
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
            How we use cookies on our website.
          </p>
        </div>
      </section>
      <div className="container max-w-4xl py-12 md:py-24">
        <div className="prose prose-lg mx-auto max-w-none dark:prose-invert">
          <h2>1. What Are Cookies?</h2>
          <p>
            Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work, or work more efficiently, as well as to provide information to the owners of the site.
          </p>

          <h2>2. How We Use Cookies</h2>
          <p>
            We use cookies for a few purposes:
          </p>
          <ul>
            <li>
              <strong>Essential Cookies:</strong> These are necessary for the website to function properly. For example, they help with site navigation and security.
            </li>
            <li>
              <strong>Analytics Cookies:</strong> We use services like Google Analytics to collect information about how visitors use our site. This helps us understand which pages are popular and how we can improve the user experience. This data is aggregated and anonymous.
            </li>
            <li>
              <strong>Preference Cookies:</strong> These cookies remember your preferences, like your preferred theme (light or dark mode), to enhance your experience on subsequent visits.
            </li>
          </ul>

          <h2>3. Managing Cookies</h2>
          <p>
            You can control and manage cookies in various ways. Most web browsers allow you to accept or reject cookies through their settings. Please note that if you choose to block cookies, some parts of our website may not function as intended.
          </p>

          <h2>4. Changes to This Policy</h2>
          <p>
            We may update our Cookie Policy from time to time. We will post any changes on this page, so please review it periodically.
          </p>

          <h2>5. Contact Us</h2>
          <p>
            If you have any questions about our use of cookies, you can contact us at info@franciscoem.example.
          </p>
        </div>
      </div>
    </div>
  );
}
