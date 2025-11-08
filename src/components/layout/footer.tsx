import { Github, Linkedin, Twitter, Dribbble, Instagram, Facebook } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

function Logo() {
    return (
        <Link href="/" className="text-4xl font-bold text-red-500 border-2 border-red-500 px-4 py-2">
            B.
        </Link>
    );
}

export default function Footer() {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Dribbble, href: '#', label: 'Dribbble' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="container py-12 text-center px-6 md:px-8">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <p className="mx-auto mb-8 max-w-2xl">
          Itaque earum rerum hic tenetur asaltaque earum rerum hic tenetur asap iente delectus ac elit in coeiciendis maiores.
        </p>
        <div className="mb-8 flex justify-center gap-4">
          {socialLinks.map((social) => (
            <Button key={social.label} variant="ghost" size="icon" asChild className="rounded-full bg-gray-700 text-white hover:bg-red-500">
              <Link href={social.href} aria-label={social.label}>
                <social.icon className="h-5 w-5" />
              </Link>
            </Button>
          ))}
        </div>
        <div className="border-t border-gray-700 pt-8">
          <p className="text-sm">
            © {new Date().getFullYear()} Biodata. All Rights Reserved | WordPress Theme by{' '}
            <Link href="#" className="text-red-500 hover:underline">
              W3Layouts.
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
