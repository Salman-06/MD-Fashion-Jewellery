"use client"

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Search, ShoppingBag, User } from 'lucide-react';
import Image from 'next/image';
import { Logo } from '@/components/icons';

const navLinks = [
    { href: '#shop', label: 'SHOP' },
    { href: '#story', label: 'OUR STORY' },
    { href: '#journal', label: 'JOURNAL' },
    { href: '#contact', label: 'CONTACT' },
];

const newInProducts = [
  {
    name: 'Sri Double heart Ring - 18K Gold Plated',
    price: '749.00',
    image: '/ring.webp',
    imageHint: 'gold ring'
  },
  {
    name: 'Diva Twina Hoops - 18K Gold',
    price: '1,299.00',
    image: '/Diva_twina.webp',
    imageHint: 'diamond earrings'
  },
  {
    name: 'Elsa 4-Pcs Heart Magnetic Clover Necklace - 18K Gold',
    price: '849.00',
    image: '/Necklace 1.webp',
    imageHint: 'gold necklace'
  },
  {
    name: 'Evil Eye Bracelet – 18K Gold',
    price: '1,399.00',
    image: '/EVIL_EYE-TAR-1.webp',
    imageHint: 'delicate bracelet'
  },
    {
    name: 'Selene Heart Necklace - 18K Gold',
    price: '849.00',
    image: '/selene1.webp',
    imageHint: 'gold hoops'
  },
]

const categories = [
    { name: 'Gold Jewellery', image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxHb2xkJTIwSmV3ZWxsZXJ5fGVufDB8fHx8MTc1NTI3NDg1NHww&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'gold jewellery' },
    { name: 'Imitation Jewellery', image: 'https://images.unsplash.com/photo-1744196988043-78466f6ed98a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxJbWl0YXRpb24lMjBKZXdlbGxlcnl8ZW58MHx8fHwxNzU1Mjc0ODcwfDA&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'imitation jewellery' },
]

const journalPosts = [
    { title: 'The Art of Layering: A Guide to Stacking Your Jewellery', image: '/journal1.jpg', imageHint: 'jewelry layering' },
    { title: 'Behind the Craft: The Making of Our Signature Collection', image: '/journal2.jpg', imageHint: 'jewelry crafting' },
    { title: 'How to Choose the Perfect Engagement Ring', image: '/journal3.jpg', imageHint: 'engagement ring' },
]

export default function Home() {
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
                <SheetHeader className="sr-only">
                  <SheetTitle>Mobile Menu</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-8 pt-10">
                    <a href="#" className="text-2xl font-bold font-serif text-primary flex items-center gap-2">
                      <Logo className="w-8 h-8"/>
                      MD
                    </a>
                    <nav className="flex flex-col gap-4">
                        {navLinks.map(link => (
                            <a key={link.label} href={link.href} className="text-lg font-medium text-foreground hover:text-primary">{link.label}</a>
                        ))}
                    </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
          <div className="hidden md:flex items-center justify-start flex-1">
             <a href="#" className="text-3xl font-bold font-serif text-primary flex items-center gap-2">
                <Logo className="w-10 h-10" />
                MD
              </a>
          </div>

          <nav className="hidden md:flex items-center justify-center gap-8 flex-1">
            {navLinks.map(link => (
                <a key={link.label} href={link.href} className="text-sm font-medium uppercase tracking-wider text-foreground/80 hover:text-foreground">{link.label}</a>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-4 flex-1">
            <Button variant="ghost" size="icon" className="hidden md:inline-flex">
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>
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
        {/* Hero Section */}
        <section className="relative h-[80vh] w-full">
            <Image
                src="https://images.unsplash.com/photo-1611652022417-a5211920745c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxKZXdlbGxlcnl8ZW58MHx8fHwxNzU1Mjc2MTkzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Woman wearing elegant jewelry"
                layout="fill"
                objectFit="cover"
                className="z-0"
                data-ai-hint="elegant jewelry model"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="relative z-10 flex h-full flex-col items-center justify-end pb-20 text-center text-white">
                <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight">Modern Heirlooms</h1>
                <p className="mt-4 max-w-xl text-lg text-foreground/80">Crafted for today, treasured forever. Discover our collection of timeless jewellery.</p>
                <Button size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 rounded-none uppercase tracking-widest font-semibold">Shop Now</Button>
            </div>
        </section>

        {/* As Seen In */}
        <section className="py-12 bg-secondary/50">
            <div className="container">
                <div className="flex justify-around items-center gap-8 opacity-60">
                    <p className="font-serif text-2xl">VOGUE</p>
                    <p className="font-serif text-2xl">Harper's BAZAAR</p>
                    <p className="font-serif text-2xl">ELLE</p>
                    <p className="font-serif text-2xl">GQ</p>
                </div>
            </div>
        </section>


        {/* New In Section */}
        <section className="py-20">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif">New In</h2>
              <p className="text-muted-foreground mt-2">Explore our latest arrivals.</p>
            </div>
            <Carousel opts={{ align: "start", loop: true }} className="w-full">
              <CarouselContent>
                {newInProducts.map((product, index) => (
                  <CarouselItem key={index} className="md:basis-1/3 lg:basis-1/4">
                    <div className="p-1">
                      <Card className="bg-transparent border-0 shadow-none text-center">
                        <CardContent className="p-0">
                          <Image
                            src={product.image}
                            alt={product.name}
                            width={400}
                            height={500}
                            className="w-full h-auto object-cover"
                            data-ai-hint={product.imageHint}
                          />
                          <h3 className="mt-4 text-lg font-semibold">{product.name}</h3>
                          <p className="text-muted-foreground">{product.price}</p>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-0 -translate-x-1/2" />
              <CarouselNext className="right-0 translate-x-1/2" />
            </Carousel>
          </div>
        </section>
        
        {/* Category Section */}
        <section id="shop" className="py-20 bg-secondary/30">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-serif">Shop by Category</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {categories.map(category => (
                        <div key={category.name} className="relative group overflow-hidden h-96">
                            <Image
                                src={category.image}
                                alt={category.name}
                                layout="fill"
                                objectFit="cover"
                                className="transition-transform duration-500 group-hover:scale-105"
                                data-ai-hint={category.imageHint}
                            />
                            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                <h3 className="font-serif text-3xl text-white">{category.name}</h3>
                            </div>
                            <a href="#" className="absolute inset-0" aria-label={`Shop ${category.name}`}></a>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Ethos Section */}
        <section id="story" className="py-20">
            <div className="container grid md:grid-cols-2 gap-16 items-center">
                <div className="order-2 md:order-1">
                    <h2 className="font-serif text-4xl">Our Ethos</h2>
                    <p className="mt-4 text-muted-foreground leading-relaxed">
                        At MD Fashion Jewellery, we believe in creating more than just beautiful jewellery. We are committed to ethical sourcing, sustainable practices, and exceptional craftsmanship. Each piece is designed to be a modern heirloom, a testament to timeless style and conscious luxury.
                    </p>
                    <Button variant="outline" className="mt-8 rounded-none uppercase tracking-widest font-semibold">Read Our Story</Button>
                </div>
                <div className="order-1 md:order-2">
                    <Image
                        src="/hero.jpg"
                        alt="Jewellery design process"
                        width={800}
                        height={600}
                        className="w-full h-auto object-cover"
                        data-ai-hint="jewelry workshop"
                    />
                </div>
            </div>
        </section>
        
        {/* Journal Section */}
        <section id="journal" className="py-20 bg-secondary/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif">From the Journal</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {journalPosts.map((post, index) => (
                <Card key={index} className="bg-transparent border-0 shadow-none">
                  <CardContent className="p-0">
                    <Image
                        src={post.image}
                        alt={post.title}
                        width={600}
                        height={400}
                        className="w-full h-auto object-cover"
                        data-ai-hint={post.imageHint}
                    />
                    <h3 className="mt-4 text-lg font-semibold">{post.title}</h3>
                    <a href="#" className="text-sm text-primary uppercase tracking-wider font-semibold mt-2 inline-block">Read More</a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section id="contact" className="py-20">
          <div className="container text-center max-w-2xl mx-auto">
            <h2 className="text-4xl font-serif">Join The Club</h2>
            <p className="mt-4 text-muted-foreground">
              Subscribe for exclusive access to new collections, special events, and insider-only sales.
            </p>
            <form className="mt-8 flex gap-4">
              <Input type="email" placeholder="Your email address" className="bg-secondary/50 border-border rounded-none h-12" />
              <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none h-12 uppercase tracking-widest font-semibold">Subscribe</Button>
            </form>
          </div>
        </section>

      </main>

      <footer className="w-full border-t border-border/40 py-16 bg-secondary/30">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
                <h3 className="font-semibold text-lg mb-4">HELP</h3>
                <ul className="space-y-2 text-muted-foreground">
                    <li><a href="#" className="hover:text-foreground">FAQ</a></li>
                    <li><a href="#" className="hover:text-foreground">Shipping</a></li>
                    <li><a href="#" className="hover:text-foreground">Returns & Exchanges</a></li>
                    <li><a href="#" className="hover:text-foreground">Contact Us</a></li>
                </ul>
            </div>
            <div>
                <h3 className="font-semibold text-lg mb-4">COMPANY</h3>
                <ul className="space-y-2 text-muted-foreground">
                    <li><a href="#" className="hover:text-foreground">Our Story</a></li>
                    <li><a href="#" className="hover:text-foreground">Journal</a></li>
                    <li><a href="#" className="hover:text-foreground">Careers</a></li>
                    <li><a href="#" className="hover:text-foreground">Stockists</a></li>
                </ul>
            </div>
            <div>
                <h3 className="font-semibold text-lg mb-4">LEGAL</h3>
                <ul className="space-y-2 text-muted-foreground">
                    <li><a href="#" className="hover:text-foreground">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-foreground">Terms of Service</a></li>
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
