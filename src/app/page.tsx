import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, BarChart, Users, Lightbulb } from 'lucide-react';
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

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-primary">Acme Consulting</h1>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#features" className="text-foreground/60 hover:text-foreground">Features</a>
            <a href="#testimonials" className="text-foreground/60 hover:text-foreground">Testimonials</a>
            <a href="#contact" className="text-foreground/60 hover:text-foreground">Contact</a>
          </nav>
          <Button>Get Started</Button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section 
          className="relative py-20 md:py-32 bg-cover bg-center" 
          style={{backgroundImage: "url('https://placehold.co/1920x1080.png')"}}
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

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20">
          <div className="container">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold">What Our Clients Say</h3>
               <p className="text-muted-foreground mt-2">Real stories from businesses we've helped.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <p className="italic">"{testimonial.quote}"</p>
                    <p className="mt-4 font-semibold text-right">- {testimonial.author}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section id="contact" className="py-20 bg-primary text-primary-foreground">
          <div className="container text-center">
            <h3 className="text-3xl font-bold">Ready to Grow Your Business?</h3>
            <p className="mt-2 max-w-xl mx-auto">
              Let's talk about how we can help you achieve your goals. Contact us today for a free consultation.
            </p>
            <div className="mt-6">
              <Button size="lg" variant="secondary">Contact Us</Button>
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
