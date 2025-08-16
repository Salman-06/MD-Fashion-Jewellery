"use client"

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu, ShoppingBag, User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Logo } from '@/components/icons';

const navLinks = [
    { href: '/#collections', label: 'Collections' },
    { href: '/about', label: 'About Us' },
    { href: '/#testimonials', label: 'Testimonials' },
    { href: '/#contact', label: 'Contact' },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
       <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-20 items-center justify-between px-4 md:px-6">
          <div className="flex items-center md:hidden">
             <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-3/4 bg-background">
                <SheetHeader>
                  <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-8 pt-10">
                    <Link href="/" className="text-2xl font-bold font-serif text-primary flex items-center gap-2">
                      <Logo className="w-8 h-8"/>
                      MD
                    </Link>
                    <nav className="flex flex-col gap-4">
                        {navLinks.map(link => (
                            <Link key={link.label} href={link.href} className="text-lg font-medium text-foreground hover:text-primary">{link.label}</Link>
                        ))}
                    </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
          <div className="hidden md:flex items-center justify-start flex-1">
             <Link href="/" className="text-3xl font-bold font-serif text-primary flex items-center gap-2">
                <Logo className="w-10 h-10" />
                MD Fashion Jewellery
              </Link>
          </div>

          <nav className="hidden md:flex items-center justify-center gap-8 flex-1">
            {navLinks.map(link => (
                <Link key={link.label} href={link.href} className="text-sm font-medium uppercase tracking-wider text-foreground/80 hover:text-foreground">{link.label}</Link>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-4 flex-1">
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
              <span className="sr-only">Account</span>
            </Button>
            <Button variant="ghost" size="icon">
              <ShoppingBag className="h-5 w-5" />
              <span className="sr-only">Cart</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-20 bg-secondary/20 relative">
             <Image
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070&auto=format&fit=crop"
                alt="About Us Background"
                layout="fill"
                objectFit="cover"
                className="z-0 opacity-20"
                data-ai-hint="jewelry display"
             />
            <div className="container text-center relative z-10">
                <h1 className="text-5xl font-serif font-bold">About Us</h1>
                <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">Learn about our journey, values, and commitment to bringing you the finest jewellery in Coimbatore.</p>
            </div>
        </section>

        <section className="py-20">
            <div className="container grid md:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="font-serif text-4xl">Our Journey</h2>
                    <p className="mt-4 text-muted-foreground leading-relaxed">
                        Founded in 2021, MD Fashion Jewellery was born with a simple dream – to bring timeless jewellery within everyone’s reach. Nestled in Saravanampatti, Coimbatore, we serve customers who seek quality, elegance, and affordability in one place.
                    </p>
                </div>
                <div>
                    <Image
                        src="https://images.unsplash.com/photo-1659682699444-9ebad278fbd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMXx8SmV3ZWxsZXJ5JTIwd29ya3Nob3AlMjB8ZW58MHx8fHwxNzU1MzM4NDI1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                        alt="Jewellery workshop"
                        width={800}
                        height={600}
                        className="w-full h-auto object-cover rounded-lg"
                        data-ai-hint="jewelry workshop"
                    />
                </div>
            </div>
        </section>
        
        <section className="py-20 bg-secondary/20">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="font-serif text-4xl">What We Stand For</h2>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                    <div>
                        <h3 className="text-xl font-semibold mb-2">Tradition & Modernity</h3>
                        <p className="text-muted-foreground">Jewellery that respects our heritage yet embraces new trends.</p>
                    </div>
                     <div>
                        <h3 className="text-xl font-semibold mb-2">Every Occasion Jewellery</h3>
                        <p className="text-muted-foreground">Whether it’s daily wear, weddings, or festive gatherings, we have something for everyone.</p>
                    </div>
                     <div>
                        <h3 className="text-xl font-semibold mb-2">Affordable Luxury</h3>
                        <p className="text-muted-foreground">Stylish designs without compromising on quality.</p>
                    </div>
                     <div>
                        <h3 className="text-xl font-semibold mb-2">Rental Convenience</h3>
                        <p className="text-muted-foreground">Exclusive bridal and antique sets available for rent at pocket-friendly prices.</p>
                    </div>
                </div>
            </div>
        </section>

         <section className="py-20">
            <div className="container grid md:grid-cols-2 gap-16 items-center">
                 <div className="order-2 md:order-1">
                    <Image
                        src="https://images.unsplash.com/photo-1635767798638-3e25273a8236?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxOZWNrbGFjZSUyMHxlbnwwfHx8fDE3NTUzMzg0NjB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                        alt="Close-up of a necklace"
                        width={800}
                        height={600}
                        className="w-full h-auto object-cover rounded-lg"
                        data-ai-hint="necklace detail"
                    />
                </div>
                <div className="order-1 md:order-2">
                    <h2 className="font-serif text-4xl">Our Mission</h2>
                    <p className="mt-4 text-muted-foreground leading-relaxed">
                       To celebrate beauty and individuality by offering jewellery that makes every customer feel confident and radiant.
                    </p>
                    <h2 className="font-serif text-4xl mt-8">Our Vision</h2>
                    <p className="mt-4 text-muted-foreground leading-relaxed">
                       To become the most trusted jewellery destination in Coimbatore, known for elegance, service, and innovation.
                    </p>
                </div>
            </div>
        </section>


      </main>

      <footer className="w-full border-t border-border/40 py-16 bg-secondary/30">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
                <h3 className="font-semibold text-lg mb-4">SHOP</h3>
                <ul className="space-y-2 text-muted-foreground">
                    <li><Link href="/#collections" className="hover:text-foreground">Gold Jewellery</Link></li>
                    <li><Link href="/#collections" className="hover:text-foreground">Imitation Jewellery</Link></li>
                    <li><Link href="/#collections" className="hover:text-foreground">Bridal Collection</Link></li>
                    <li><Link href="/#collections" className="hover:text-foreground">Jewellery Rentals</Link></li>
                </ul>
            </div>
            <div>
                <h3 className="font-semibold text-lg mb-4">COMPANY</h3>
                <ul className="space-y-2 text-muted-foreground">
                    <li><Link href="/about" className="hover:text-foreground">About Us</Link></li>
                    <li><Link href="/#testimonials" className="hover:text-foreground">Testimonials</Link></li>
                    <li><Link href="#" className="hover:text-foreground">Careers</Link></li>
                </ul>
            </div>
            <div>
                <h3 className="font-semibold text-lg mb-4">HELP</h3>
                <ul className="space-y-2 text-muted-foreground">
                    <li><Link href="#" className="hover:text-foreground">FAQ</Link></li>
                    <li><Link href="/#contact" className="hover:text-foreground">Contact Us</Link></li>
                     <li><Link href="#" className="hover:text-foreground">Privacy Policy</Link></li>
                    <li><Link href="#" className="hover:text-foreground">Terms of Service</Link></li>
                </ul>
            </div>
             <div>
                <h3 className="font-semibold text-lg mb-4">SOCIAL</h3>
                <ul className="space-y-2 text-muted-foreground">
                    <li><a href="#" className="hover:text-foreground">Instagram</a></li>
                    <li><a href="#" className="hover:text-foreground">Pinterest</a></li>
                    <li><a href="#" className="hover:text-foreground">Facebook</a></li>
                </ul>
            </div>
        </div>
        <div className="container text-center mt-12 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MD Fashion Jewellery. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

    

    