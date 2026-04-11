import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Lock, 
  Heart, 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  Zap,
  Menu,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-mockup');
  const featureImages = {
    focus: PlaceHolderImages.find(img => img.id === 'feature-focus'),
    lock: PlaceHolderImages.find(img => img.id === 'feature-lock'),
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Lock className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">PrayerLock</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">How it works</a>
            <a href="#download" className="hover:text-primary transition-colors">Download</a>
          </nav>

          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden sm:flex">Login</Button>
            <Button className="bg-primary text-white hover:bg-primary/90 rounded-full px-6">
              Get Started
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-background py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1 text-center lg:text-left space-y-8 max-w-2xl mx-auto lg:mx-0">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary font-medium text-sm animate-fade-in">
                  <Sparkles className="w-4 h-4" />
                  <span>Now available on iOS & Android</span>
                </div>
                <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
                  Your Sanctuary in a <span className="text-primary italic">Digital World</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Transform your prayer life by locking out distractions. PrayerLock creates a sacred digital space, helping you stay focused on what truly matters.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 h-14 text-lg">
                    Start Your Journey
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <span className="text-2xl font-bold">10k+</span>
                      <span className="text-xs text-muted-foreground uppercase tracking-widest">Users</span>
                    </div>
                    <div className="w-px h-10 bg-border mx-2" />
                    <div className="flex flex-col items-center">
                      <span className="text-2xl font-bold">4.9/5</span>
                      <span className="text-xs text-muted-foreground uppercase tracking-widest">Rating</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1 relative w-full max-w-[500px] lg:max-w-none">
                <div className="relative z-10 w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white bg-muted">
                  {heroImage && (
                    <Image 
                      src={heroImage.imageUrl} 
                      alt={heroImage.description}
                      fill
                      className="object-cover"
                      priority
                      data-ai-hint={heroImage.imageHint}
                    />
                  )}
                  {/* Mockup Overlay elements */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent pointer-events-none" />
                </div>
                {/* Decorative background blobs */}
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/20 blur-[100px] rounded-full -z-0" />
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-secondary/20 blur-[100px] rounded-full -z-0" />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-white/50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
              <h2 className="text-4xl font-bold tracking-tight">Built for Spiritual Resilience</h2>
              <p className="text-lg text-muted-foreground">
                Everything you need to cultivate a deeper, more intentional prayer life in our noisy world.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <ShieldCheck className="w-8 h-8 text-primary" />,
                  title: "Distraction Lockout",
                  description: "Automatically block notifications and addictive apps during your scheduled prayer times."
                },
                {
                  icon: <Clock className="w-8 h-8 text-primary" />,
                  title: "Sacred Schedules",
                  description: "Establish morning, noon, and evening prayer routines that sync with your lifestyle."
                },
                {
                  icon: <Heart className="w-8 h-8 text-primary" />,
                  title: "Spiritual Journaling",
                  description: "Capture reflections and prayer requests in a secure, beautiful digital diary."
                },
                {
                  icon: <Zap className="w-8 h-8 text-primary" />,
                  title: "Focused Audio",
                  description: "Curated ambient soundscapes and guided sessions to help you enter into presence."
                },
                {
                  icon: <Sparkles className="w-8 h-8 text-primary" />,
                  title: "Progress Insights",
                  description: "Visualize your spiritual consistency and growth over time with gentle nudges."
                },
                {
                  icon: <Lock className="w-8 h-8 text-primary" />,
                  title: "Privacy First",
                  description: "Your prayers are yours alone. End-to-end encryption ensures total confidentiality."
                }
              ].map((feature, idx) => (
                <Card key={idx} className="border-none shadow-sm hover:shadow-md transition-shadow rounded-3xl overflow-hidden bg-background">
                  <CardContent className="p-8 space-y-4">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Section - Asymmetrical Layout */}
        <section className="py-24 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="relative group">
                <div className="aspect-square relative rounded-[3rem] overflow-hidden shadow-2xl">
                  {featureImages.focus && (
                    <Image 
                      src={featureImages.focus.imageUrl} 
                      alt={featureImages.focus.description}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      data-ai-hint={featureImages.focus.imageHint}
                    />
                  )}
                </div>
                <div className="absolute -bottom-10 -right-10 bg-primary p-8 rounded-3xl text-white shadow-xl max-w-xs hidden md:block">
                  <p className="text-lg font-medium italic">"PrayerLock changed how I start my day. I no longer reach for social media, I reach for the Spirit."</p>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-white/20" />
                    <span className="font-bold text-sm">— Sarah J., Member since 2023</span>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight">Focusing on what truly <span className="text-secondary">matters</span></h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  In an era where attention is the new currency, reclaim yours for the most important conversation of your life. PrayerLock isn't just an app; it's a digital boundary that respects your spiritual needs.
                </p>
                <ul className="space-y-4">
                  {[
                    "Eliminate 'just checking' habits",
                    "Deepen your meditation sessions",
                    "Build lasting prayer habits",
                    "Connect with your spiritual community"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                        <ChevronRight className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button className="bg-primary text-white rounded-full px-8 h-12">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Download Section */}
        <section id="download" className="py-24">
          <div className="container mx-auto px-4">
            <div className="bg-primary rounded-[3rem] p-12 lg:p-20 text-white relative overflow-hidden text-center lg:text-left">
              <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8 max-w-xl">
                  <h2 className="text-4xl lg:text-6xl font-extrabold leading-tight">Ready to transform your spiritual life?</h2>
                  <p className="text-primary-foreground/90 text-xl leading-relaxed">
                    Join thousands of believers who have unlocked a deeper connection through intentional, distraction-free prayer.
                  </p>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                    <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 rounded-2xl h-16 px-8 flex items-center gap-3">
                      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.5 13c-.01-3.12 2.54-4.63 2.66-4.7-1.44-2.11-3.69-2.39-4.49-2.42-1.92-.2-3.75 1.13-4.73 1.13-.97 0-2.48-1.1-4.08-1.07-2.1.03-4.04 1.23-5.11 3.12-2.18 3.8-.56 9.42 1.56 12.48 1.04 1.5 2.27 3.18 3.89 3.12 1.56-.06 2.15-1.01 4.04-1.01 1.88 0 2.43 1.01 4.07 0.98 1.67-.03 2.74-1.52 3.76-3 1.18-1.72 1.67-3.39 1.69-3.48-.04-.01-3.26-1.25-3.29-4.88zm-2.81-8.52c.86-1.05 1.44-2.51 1.28-3.97-1.25.05-2.77.84-3.67 1.89-.8.93-1.51 2.42-1.32 3.84 1.39.11 2.84-.71 3.71-1.76z"/>
                      </svg>
                      <div className="flex flex-col items-start leading-none">
                        <span className="text-[10px] uppercase font-bold opacity-70">Download on the</span>
                        <span className="text-xl font-bold">App Store</span>
                      </div>
                    </Button>
                    <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 rounded-2xl h-16 px-8 flex items-center gap-3">
                      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L18.81,17.12L4.65,22.35C4.31,22.48 3.96,22.45 3.69,22.31L13.5,12.5L16.81,15.12M13.5,11.5L3.69,1.69C3.96,1.55 4.31,1.52 4.65,1.65L18.81,6.88L16.81,8.88L13.5,11.5M14.5,12.5L17.5,10.12L21.35,11.5C21.75,11.64 22,12 22,12.5C22,13 21.75,13.36 21.35,13.5L17.5,14.88L14.5,12.5Z"/>
                      </svg>
                      <div className="flex flex-col items-start leading-none">
                        <span className="text-[10px] uppercase font-bold opacity-70">Get it on</span>
                        <span className="text-xl font-bold">Google Play</span>
                      </div>
                    </Button>
                  </div>
                </div>
                <div className="hidden lg:block relative h-[600px]">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[600px] bg-white rounded-[2.5rem] shadow-2xl border-4 border-primary-foreground/20 overflow-hidden transform rotate-6 scale-110">
                    {heroImage && (
                      <Image 
                        src={heroImage.imageUrl} 
                        alt={heroImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={heroImage.imageHint}
                      />
                    )}
                  </div>
                </div>
              </div>
              
              {/* Decorative circle in download section */}
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-[80px]" />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-background py-16 border-t">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12">
            <div className="col-span-2 lg:col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Lock className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold tracking-tight">PrayerLock</span>
              </div>
              <p className="text-muted-foreground max-w-xs">
                Empowering your spiritual journey through mindful technology and distraction-free prayer spaces.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer">
                  <span className="sr-only">Twitter</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </div>
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer">
                  <span className="sr-only">Instagram</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">Product</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Roadmap</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Support</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">Legal</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2024 PrayerLock. All rights reserved.</p>
            <div className="flex gap-8">
              <span>English (US)</span>
              <div className="flex gap-2 items-center">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span>Systems Operational</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}