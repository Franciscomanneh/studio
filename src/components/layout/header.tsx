'use client';

import { Menu, X, Moon, ChevronDown, Sun } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';

import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { NAV_LINKS } from '@/lib/data';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"


export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { setTheme, theme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  const renderNavLinks = (mobile = false) => {
    if (mobile) {
      return (
        <Accordion type="single" collapsible className="w-full">
          {NAV_LINKS.map((link) => {
            if (link.subLinks) {
              return (
                <AccordionItem key={link.label} value={link.label}>
                  <AccordionTrigger className={cn(
                    'text-lg font-bold transition-colors hover:no-underline',
                     pathname.startsWith(link.href || '#') ? 'text-primary' : 'text-muted-foreground hover:text-accent-foreground',
                  )}>
                    {link.label}
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col gap-4 pl-4">
                      {link.subLinks.map((subLink) => (
                        <Link
                          key={subLink.href}
                          href={subLink.href}
                          onClick={handleLinkClick}
                          className={cn(
                            'text-lg font-bold text-muted-foreground transition-colors hover:text-accent-foreground',
                             pathname === subLink.href && 'text-primary'
                          )}
                        >
                          {subLink.label}
                        </Link>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            }
            return (
               <Link
                  key={link.href}
                  href={link.href!}
                  onClick={handleLinkClick}
                  className={cn(
                    'flex items-center text-lg font-bold transition-colors hover:text-accent-foreground py-4',
                    pathname === link.href ? 'text-primary' : 'text-muted-foreground'
                  )}
                >
                  {link.label}
                </Link>
            )
          })}
        </Accordion>
      );
    }


    return NAV_LINKS.map((link) => {
      if (link.subLinks) {
        return (
          <DropdownMenu key={link.label}>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  'text-sm font-bold transition-colors hover:text-accent-foreground focus-visible:ring-0',
                  pathname.startsWith(link.href || '#') ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                {link.label}
                <ChevronDown className="ml-1 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {link.subLinks.map((subLink) => (
                <DropdownMenuItem key={subLink.href} asChild>
                  <Link href={subLink.href}>{subLink.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        );
      }

      return (
        <Link
          key={link.href}
          href={link.href!}
          className={cn(
            'text-sm font-bold transition-colors hover:text-accent-foreground',
            pathname === link.href ? 'text-primary' : 'text-muted-foreground'
          )}
        >
          {link.label}
        </Link>
      );
    });
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b border-transparent transition-all',
        isScrolled ? 'border-border bg-background/80 backdrop-blur-sm' : ''
      )}
    >
      <div className="container flex h-20 items-center justify-between">
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {renderNavLinks()}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
             <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
                <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle Theme</span>
            </Button>
            <Button asChild>
              <Link href="/contact">Free Consultation</Link>
            </Button>
        </div>


        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full bg-background p-0">
              <div className="flex h-full flex-col">
                 <div className="flex items-center justify-between border-b px-6 py-5">
                  <Logo />
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <X className="h-6 w-6" />
                      <span className="sr-only">Close menu</span>
                    </Button>
                  </SheetTrigger>
                </div>
                <nav className="mt-8 flex flex-col gap-2 px-6">
                  {renderNavLinks(true)}
                </nav>
                <div className="mt-auto p-6">
                  <Button asChild className="w-full">
                    <Link href="/contact" onClick={handleLinkClick}>Free Consultation</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
