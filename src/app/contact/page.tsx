import { Mail, Phone, MapPin } from 'lucide-react';
import ContactForm from './contact-form';

export default function ContactPage() {
  return (
    <div className="container py-12 md:py-24 text-center">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Contact Me</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Have a project in mind or just want to say hello? I&apos;d love to hear from you.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2">
        <div className="space-y-8 text-center md:text-left">
          <h2 className="font-headline text-3xl font-semibold">Get in Touch</h2>
          <div className="space-y-4">
            <div className="flex flex-col items-center gap-4 md:flex-row md:items-start">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Email</h3>
                <a href="mailto:contact@francisco.dev" className="text-muted-foreground hover:text-primary">
                  contact@francisco.dev
                </a>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4 md:flex-row md:items-start">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Phone</h3>
                <a href="tel:+1234567890" className="text-muted-foreground hover:text-primary">
                  +1 (234) 567-890
                </a>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4 md:flex-row md:items-start">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Location</h3>
                <p className="text-muted-foreground">San Francisco, CA</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-left">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
