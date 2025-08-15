
"use client"

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Gem, MapPin, BarChart, Users, Lightbulb, Menu } from 'lucide-react';
import Image from 'next/image';

const features = [
  {
    icon: <BarChart className="h-10 w-10 text-primary" />,
    title: 'Data-Driven Strategies',
    description: 'We analyze market trends and consumer data to develop strategies that drive growth and create a competitive advantage.',
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: 'Expert Team',
    description: 'Our team of experienced consultants brings a wealth of knowledge from various industries to provide you with the best solutions.',
  },
  {
    icon: <Lightbulb className="h-10 w-10 text-primary" />,
    title: 'Innovative Solutions',
    description: 'We pride ourselves on thinking outside the box to deliver innovative and creative solutions that solve your unique challenges.',
  },
];

const services = [
    {
        icon: <Gem className="h-10 w-10 text-primary" />,
        title: 'Gold Jewellery',
        description: 'Exquisite designs in pure gold, crafted to perfection for every occasion.',
        image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxHb2xkJTIwSmV3ZWxsZXJ5fGVufDB8fHx8MTc1NTI3NDg1NHww&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'gold necklace'
    },
    {
        icon: <Gem className="h-10 w-10 text-primary" />,
        title: 'Imitation Jewellery',
        description: 'High-quality, affordable and stylish imitation jewellery for the modern look.',
        image: 'https://images.unsplash.com/photo-1744196988043-78466f6ed98a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxJbWl0YXRpb24lMjBKZXdlbGxlcnl8ZW58MHx8fHwxNzU1Mjc0ODcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'fashion earring'
    },
]

const testimonials = [
  {
    quote: '"Working with Acme Consulting has been a game-changer for our business. Their insights and strategies have been invaluable."',
    author: 'John Doe, CEO of InnoTech',
  },
  {
    quote: '"The team at Acme is professional, knowledgeable, and dedicated. They truly care about their clients\' success."',
    author: 'Jane Smith, Founder of StartUp Co.',
  },
];

const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#services', label: 'Services' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#contact', label: 'Contact' },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-primary">Acme Consulting</h1>
          </div>
          <nav className="hidden md:flex gap-6">
            {navLinks.map(link => (
                <a key={link.href} href={link.href} className="text-foreground/60 hover:text-foreground">{link.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Button className="hidden md:flex">Get Started</Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="flex flex-col gap-6 pt-10">
                    <h2 className="text-xl font-bold text-primary">Menu</h2>
                    <nav className="flex flex-col gap-4">
                        {navLinks.map(link => (
                            <a key={link.href} href={link.href} className="text-lg font-medium text-foreground/80 hover:text-foreground">{link.label}</a>
                        ))}
                    </nav>
                    <Button>Get Started</Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section 
          className="relative py-20 md:py-32 bg-cover bg-center" 
          style={{backgroundImage: "url('https://images.unsplash.com/photo-1599352431227-82a472099194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxqd2VscnklMjByaW5nfGVufDB8fHx8MTc1NTI3NTExOXww&ixlib=rb-4.1.0&q=80&w=1080')"}}
          data-ai-hint="jewelry ring"
        >
          <div className="absolute inset-0 bg-black/50" />
          <div className="container relative text-center text-primary-foreground">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
              Unlock Your Business Potential
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-primary-foreground/80">
              We provide expert consulting services to help you navigate the complexities of the modern business landscape.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" variant="secondary">Request a Consultation</Button>
              <Button size="lg" variant="outline">Learn More</Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-muted">
          <div className="container">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold">Why Choose Us?</h3>
              <p className="text-muted-foreground mt-2">Core features that set us apart.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit">
                      {feature.icon}
                    </div>
                    <CardTitle className="mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20">
            <div className="container">
                <div className="text-center mb-12">
                    <h3 className="text-3xl font-bold">Our Services</h3>
                    <p className="text-muted-foreground mt-2">Discover our exquisite jewellery collections.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <Card key={index} className="overflow-hidden">
                             <Image
                                src={service.image}
                                alt={service.title}
                                width={600}
                                height={400}
                                className="w-full h-64 object-cover"
                                data-ai-hint={service.imageHint}
                            />
                            <CardHeader>
                                <div className="flex items-center gap-4">
                                    {service.icon}
                                    <CardTitle>{service.title}</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{service.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 bg-muted">
          <div className="container">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold">What Our Clients Say</h3>
               <p className="text-muted-foreground mt-2">Real stories from businesses we've helped.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <p className="italic">{testimonial.quote}</p>
                    <p className="mt-4 font-semibold text-right">- {testimonial.author}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* Contact Section */}
        <section id="contact" className="py-20">
          <div className="container">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold">Contact Us</h3>
              <p className="text-muted-foreground mt-2">Get in touch with us for a free consultation.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4 mb-4">
                        <MapPin className="h-6 w-6 text-primary" />
                        <p>123 Acme St, San Francisco, CA 94107</p>
                    </div>
                     <div className="aspect-w-16 aspect-h-9 rounded-md overflow-hidden">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.257657539424!2d-122.4042393846816!3d37.78499797975823!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808c4c11b8c3%3A0x2a8e8ec8e5e8e8b8!2s123%20Acme%20St%2C%20San%20Francisco%2C%20CA%2094107!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen={false}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                  </CardContent>
                </Card>
              </div>
               <div>
                  <Card>
                      <CardHeader>
                          <CardTitle>Send us a Message</CardTitle>
                      </CardHeader>
                      <CardContent>
                          <form className="flex flex-col gap-4">
                              <input type="text" placeholder="Name" className="p-2 border rounded-md" />
                              <input type="email" placeholder="Email" className="p-2 border rounded-md" />
                              <textarea placeholder="Message" className="p-2 border rounded-md" rows={4}></textarea>
                              <Button>Send Message</Button>
                          </form>
                      </CardContent>
                  </Card>
              </div>
            </div>
          </div>
        </section>


        {/* CTA Section */}
        <section id="cta" className="py-20 bg-primary text-primary-foreground">
          <div className="container text-center">
            <h3 className="text-3xl font-bold">Ready to Grow Your Business?</h3>
            <p className="mt-2 max-w-xl mx-auto">
              Let's talk about how we can help you achieve your goals. Contact us today for a free consultation.
            </p>
            <div className="mt-6">
              <Button size="lg" variant="secondary">Request a Consultation</Button>
            </div>
          </div>
        </section>

      </main>

      <footer className="w-full border-t border-border/40 py-8">
        <div className="container flex items-center justify-center text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Acme Consulting. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
