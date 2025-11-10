
import { Github, Linkedin, Twitter, Dribbble, Instagram, Facebook } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import { NAV_LINKS } from '@/lib/data';


export default function Footer() {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Dribbble, href: '#', label: 'Dribbble' },
    { icon: Instagram, href: '#', label: 'Instagram' },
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
                  <Link href={social.href} aria-label={social.label}>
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
