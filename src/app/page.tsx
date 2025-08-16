"use client"

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { CheckCircle, MapPin, Menu, Phone, Quote, ShoppingBag, Star, User, Clock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Logo } from '@/components/icons';

const navLinks = [
    { href: '#collections', label: 'Collections' },
    { href: '/about', label: 'About Us' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#contact', label: 'Contact' },
];

const whyChooseUs = [
  { text: 'Trusted in Coimbatore – Serving our community with love and trust.' },
  { text: 'Unique Designs – Blend of tradition and modern fashion.' },
  { text: 'Affordable Options – From daily wear imitation to premium gold.' },
  { text: 'Jewellery Rentals – Bridal & festive jewellery available on rent.' },
]

const collections = [
    { 
      name: 'Gold Jewellery',
      description: 'Fine 22k and 18k handcrafted jewellery perfect for weddings, family occasions, and gifting. Discover bangles, necklaces, earrings, chains, and more.',
      image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxnb2xkJTIwbmVja2xhY2V8ZW58MHx8fHwxNzU1Mjk1ODI3fDA&ixlib=rb-4.1.0&q=80&w=1080', 
      imageHint: 'gold necklace'
    },
    { 
      name: 'Imitation Jewellery',
      description: 'Trendy and budget-friendly pieces designed for everyday wear and parties. Affordable doesn’t mean ordinary—our imitation jewellery stands out with premium finishing.',
      image: 'https://images.unsplash.com/photo-1622654392582-c51338f80aaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxmYXNoaW9uJTIwZWFycmluZ3xlbnwwfHx8fDE3NTUzMzgyODZ8MA&ixlib=rb-4.1.0&q=80&w=1080', 
      imageHint: 'fashion earring'
    },
    { 
      name: 'Bridal & Antique Collection',
      description: 'Grand, ornamental jewellery crafted for your big day. From temple-style antique sets to statement bridal chokers, we ensure you sparkle with grace.',
      image: 'https://images.unsplash.com/photo-1704342641468-ed84869227a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxicmlkYWwlMjBqZXdlbHJ5fGVufDB8fHx8MTc1NTMzODI4Nnww&ixlib=rb-4.1.0&q=80&w=1080', 
      imageHint: 'bridal jewelry'
    },
    { 
      name: 'Rental Jewellery',
      description: 'Why buy when you can rent? Our bridal jewellery rental service allows you to look stunning without overspending. Flexible packages for weddings, engagements, and events.',
      image: 'https://images.unsplash.com/photo-1647849208531-65544855dd46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxqZXdlbHJ5JTIwcmVudGFsfGVufDB8fHx8MTc1NTMzODI4Nnww&ixlib=rb-4.1.0&q=80&w=1080', 
      imageHint: 'jewelry rental'
    },
]

const testimonials = [
  { text: 'Excellent variety at reasonable prices. My go-to place for festive jewellery.' },
  { text: 'Rented bridal jewellery for my wedding – amazing designs, hassle-free service!' },
  { text: 'They always have unique designs you won’t find anywhere else in Coimbatore.' },
  { text: 'Great collection at reasonable prices. The bridal rental option was a lifesaver for our family wedding.'},
  { text: 'Unique antique jewellery that added charm to my engagement look.' },
  { text: 'The staff are friendly and help you pick the perfect design.' }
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
        {/* Hero Section */}
        <section className="relative h-[80vh] w-full">
            <Image
                src="https://images.unsplash.com/photo-1697925493572-a8da651b0c12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxlbGVnYW50JTIwamV3ZWxyeSUyMGNvbGxlY3Rpb258ZW58MHx8fHwxNzU1MzM4Mjg2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Elegant jewelry collection"
                layout="fill"
                objectFit="cover"
                className="z-0"
                data-ai-hint="elegant jewelry collection"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
            <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-4">
                <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight">✨ MD Fashion Jewellery – Where Elegance Meets Tradition</h1>
                <p className="mt-4 max-w-2xl text-lg text-foreground/80">Discover a world of exquisite gold and imitation jewellery in the heart of Saravanampatti, Coimbatore. From timeless bridal collections to everyday elegance, we craft designs that celebrate you.</p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none uppercase tracking-widest font-semibold">
                    <Link href="#collections">Explore Collections</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild className="rounded-none uppercase tracking-widest font-semibold border-white text-white hover:bg-white hover:text-black">
                     <Link href="#contact">Visit Our Store</Link>
                  </Button>
                </div>
            </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 bg-secondary/30">
          <div className="container grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif mb-8">Why Choose MD Fashion Jewellery?</h2>
              <div className="grid grid-cols-1 gap-6">
                {whyChooseUs.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-primary mt-1 shrink-0" />
                    <p className="text-muted-foreground">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
                <Image
                    src="https://images.unsplash.com/photo-1666932520912-f221217e9e24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHx3b21hbiUyMHdlYXJpbmclMjBqZXdlbHJ5fGVufDB8fHx8MTc1NTMzODI4Nnww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Woman wearing elegant jewellery"
                    width={800}
                    height={1000}
                    className="w-full h-auto object-cover rounded-lg"
                    data-ai-hint="woman wearing jewelry"
                />
            </div>
          </div>
        </section>
        
        {/* Collections Section */}
        <section id="collections" className="py-20">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-serif">Our Collections</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {collections.map(item => (
                        <Card key={item.name} className="overflow-hidden group">
                          <div className="relative h-80">
                            <Image
                                src={item.image}
                                alt={item.name}
                                layout="fill"
                                objectFit="cover"
                                className="transition-transform duration-500 group-hover:scale-105"
                                data-ai-hint={item.imageHint}
                            />
                            <div className="absolute inset-0 bg-black/20" />
                          </div>
                          <CardHeader>
                            <CardTitle className="font-serif text-2xl">{item.name}</CardTitle>
                          </CardHeader>
                          <CardContent>
                              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{item.description}</p>
                              <Button variant="outline" className="rounded-none uppercase tracking-widest font-semibold text-xs">Enquire Now</Button>
                          </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 bg-secondary/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif">What Our Customers Say</h2>
            </div>
            <Carousel opts={{ align: "start", loop: true }} className="w-full max-w-4xl mx-auto">
              <CarouselContent>
                {testimonials.map((testimonial, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-4 h-full">
                      <Card className="bg-background h-full flex flex-col justify-between">
                        <CardContent className="pt-6">
                           <Quote className="w-8 h-8 text-primary mb-4" />
                           <p className="text-muted-foreground mb-4">{testimonial.text}</p>
                        </CardContent>
                         <CardHeader className="pt-0">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-primary text-primary" />)}
                            </div>
                        </CardHeader>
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

        {/* Visit Us Section */}
        <section id="contact" className="py-20">
          <div className="container grid md:grid-cols-2 gap-16 items-center">
             <div>
                <h2 className="text-4xl font-serif mb-8">Visit Us</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-primary mt-1 shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg">Store Address</h3>
                      <p className="text-muted-foreground">MD Fashion Jewellery<br/>No. 5, R. P. Jaya Paradise, Chitra Nagar, Near Aryas Hotel, Amman Kovil Street, Saravanampatti, Coimbatore – 641035</p>
                    </div>
                  </div>
                   <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-primary mt-1 shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg">Contact Numbers</h3>
                      <p className="text-muted-foreground">Call / WhatsApp: +91 99447 21243</p>
                    </div>
                  </div>
                   <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-primary mt-1 shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg">Store Hours</h3>
                      <p className="text-muted-foreground">Open Daily – 10:00 AM to 8:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-96 w-full rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.603847387222!2d76.99584687574735!3d11.068945854619438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f7e7a2a5b6dd%3A0x685c88c729e97e8e!2sMD%20Fashion%20Jewellery!5e0!3m2!1sen!2sin!4v1700030541278!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
          </div>
        </section>

      </main>

      <footer className="w-full border-t border-border/40 py-16 bg-secondary/30">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
                <h3 className="font-semibold text-lg mb-4">SHOP</h3>
                <ul className="space-y-2 text-muted-foreground">
                    <li><Link href="#collections" className="hover:text-foreground">Gold Jewellery</Link></li>
                    <li><Link href="#collections" className="hover:text-foreground">Imitation Jewellery</Link></li>
                    <li><Link href="#collections" className="hover:text-foreground">Bridal Collection</Link></li>
                    <li><Link href="#collections" className="hover:text-foreground">Jewellery Rentals</Link></li>
                </ul>
            </div>
            <div>
                <h3 className="font-semibold text-lg mb-4">COMPANY</h3>
                <ul className="space-y-2 text-muted-foreground">
                    <li><Link href="/about" className="hover:text-foreground">About Us</Link></li>
                    <li><Link href="#testimonials" className="hover:text-foreground">Testimonials</Link></li>
                    <li><Link href="#" className="hover:text-foreground">Careers</Link></li>
                </ul>
            </div>
            <div>
                <h3 className="font-semibold text-lg mb-4">HELP</h3>
                <ul className="space-y-2 text-muted-foreground">
                    <li><Link href="#" className="hover:text-foreground">FAQ</Link></li>
                    <li><Link href="#contact" className="hover:text-foreground">Contact Us</Link></li>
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
