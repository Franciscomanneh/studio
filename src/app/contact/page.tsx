
import { Mail, MapPin, MessageCircle, Linkedin, Youtube, Facebook } from 'lucide-react';
import ContactForm from './contact-form';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M21.643 8.357c-1.071-.107-1.5-.75-1.5-1.5V6.75a2.25 2.25 0 00-2.25-2.25h-1.5a2.25 2.25 0 00-2.25 2.25v8.625c0 1.956-1.518 3.548-3.415 3.593A3.5 3.5 0 118.53 15.375v-1.125c0-.938.619-1.75 1.5-2.071.88-.322 1.5-.964 1.5-1.929V6.75A4.5 4.5 0 0115.75 2.25h1.5a4.5 4.5 0 014.5 4.5v1.5c0 .354.022.704.064.993.106.733.42 1.405.878 1.95.05.059.09.124.12.195.122.293.186.621.186.956v1.443c0 1.242-1.008 2.25-2.25 2.25h-1.5a2.25 2.25 0 01-2.25-2.25v-1.5c0-1.243 1.007-2.25 2.25-2.25h.125c.062 0 .125-.004.187-.012a2.49 2.49 0 00.938-.288c.187-.08.368-.17.54-.27.43-.248.748-.6.938-1.05.093-.225.15-.469.16-.712.011-.25.015-.5.015-.75z"/>
    </svg>
);

const socialLinks = [
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: TikTokIcon, href: '#', label: 'TikTok' },
  { icon: MessageCircle, href: 'https://wa.me/2203137203', label: 'WhatsApp' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

export default function ContactPage() {
    const heroBg = PlaceHolderImages.find((img) => img.id === 'hero-bg');
  return (
    <div>
        <section id="hero-contact" className="relative py-24 text-center md:py-32">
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
                <Badge>Contact Us</Badge>
                <h1 className="mt-4 font-headline text-4xl font-bold md:text-6xl">
                    Get in Touch
                </h1>
                <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
                    Have a project in mind or just want to say hello? I'd love to hear from you.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                    <Button asChild size="lg">
                    <Link href="#contact-form">Send a Message</Link>
                    </Button>
                </div>
            </div>
        </section>
    <div id="contact-form" className="container py-12 md:py-24">
      <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
        <div className="text-left">
          <ContactForm />
        </div>
        <div className="space-y-8 text-left">
          <div>
            <h2 className="font-headline text-3xl font-semibold">Get in touch</h2>
            <p className="mt-2 text-muted-foreground">
              Prefer to reach out directly? Here are the best ways to contact me.
            </p>
          </div>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Email</h3>
                <p className="text-sm text-muted-foreground">Get in touch for project inquiries</p>
                <a href="mailto:info@franciscomanneh.com" className="break-all hover:text-primary">
                  info@franciscomanneh.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">WhatsApp</h3>
                <p className="text-sm text-muted-foreground">Quick questions and updates</p>
                <a href="tel:+2203137203" className="hover:text-primary">
                  +220 313 72 03
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Location</h3>
                <p className="text-sm text-muted-foreground">Working with clients worldwide</p>
                <p>Remote / Global</p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Follow me</h3>
            <div className="mt-2 flex gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-md border text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  aria-label={link.label}
                >
                  <link.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
           <div>
            <h3 className="text-lg font-semibold">Response Time</h3>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-500"></span>
                    Emails: Within 24 hours
                </li>
                <li className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-yellow-500"></span>
                    WhatsApp: Within 2 hours
                </li>
                <li className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                    Weekend responses may be delayed
                </li>
            </ul>
           </div>
        </div>
      </div>
       <div className="mt-16 md:mt-24">
        <h2 className="mb-8 text-center font-headline text-3xl font-bold">My Location</h2>
        <div className="overflow-hidden rounded-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100939.985559954!2d-122.4839556!3d37.7578071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA%2C%20USA!5e0!3m2!1sen!2s!4v1684353457597!5m2!1sen!2s"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
    </div>
  );
}
