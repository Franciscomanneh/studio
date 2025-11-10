
import { Youtube, Facebook, Linkedin, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import { NAV_LINKS } from '@/lib/data';

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M21.643 8.357c-1.071-.107-1.5-.75-1.5-1.5V6.75a2.25 2.25 0 00-2.25-2.25h-1.5a2.25 2.25 0 00-2.25 2.25v8.625c0 1.956-1.518 3.548-3.415 3.593A3.5 3.5 0 118.53 15.375v-1.125c0-.938.619-1.75 1.5-2.071.88-.322 1.5-.964 1.5-1.929V6.75A4.5 4.5 0 0115.75 2.25h1.5a4.5 4.5 0 014.5 4.5v1.5c0 .354.022.704.064.993.106.733.42 1.405.878 1.95.05.059.09.124.12.195.122.293.186.621.186.956v1.443c0 1.242-1.008 2.25-2.25 2.25h-1.5a2.25 2.25 0 01-2.25-2.25v-1.5c0-1.243 1.007-2.25 2.25-2.25h.125c.062 0 .125-.004.187-.012a2.49 2.49 0 00.938-.288c.187-.08.368-.17.54-.27.43-.248.748-.6.938-1.05.093-.225.15-.469.16-.712.011-.25.015-.5.015-.75z"/>
    </svg>
);

export default function Footer() {
  const socialLinks = [
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: TikTokIcon, href: '#', label: 'TikTok' },
    { icon: MessageCircle, href: 'https://wa.me/2203137203', label: 'WhatsApp' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  const quickLinks = NAV_LINKS.filter(link => link.href && !link.subLinks);

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 text-sm">
             I build beautiful, functional, and scalable solutions for web, mobile, and AI.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map(link => (
                <li key={link.label}>
                  <Link href={link.href!} className="text-sm hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
           <div>
            <h3 className="font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-2">
                <li><Link href="/services" className="text-sm hover:text-white">Web Development</Link></li>
                <li><Link href="/services" className="text-sm hover:text-white">App Development</Link></li>
                <li><Link href="/services" className="text-sm hover:text-white">Chatbot & AI</Link></li>
                <li><Link href="/branding" className="text-sm hover:text-white">Branding</Link></li>
            </ul>
          </div>
           <div>
            <h3 className="font-semibold text-white">Follow Me</h3>
             <div className="mt-4 flex gap-4">
              {socialLinks.map((social) => (
                <Button key={social.label} variant="ghost" size="icon" asChild className="rounded-full bg-gray-700 text-white hover:bg-primary">
                  <Link href={social.href} aria-label={social.label} target="_blank" rel="noopener noreferrer">
                    <social.icon className="h-5 w-5" />
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} Francisco M. All Rights Reserved.
          </p>
          <div className="mt-4 flex justify-center gap-x-6 text-sm">
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/cookies" className="hover:text-white">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
