import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CalendarDays, Users, Zap, Star, Sparkles, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  
  return (
    <div className="flex flex-col min-h-screen relative bg-background overflow-hidden">
      {/* Dynamic Background Blurs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-20 overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 z-0 pointer-events-none opacity-50">
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" />
           <div className="absolute inset-0 bg-background/90 backdrop-blur-[2px]" />
        </motion.div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-6 inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-card border-primary/20"
          >
            <Sparkles className="h-4 w-4 text-primaryHover" />
            <span className="text-sm font-medium text-textMuted">Introducing the new EventCampus platform</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8 leading-[1.1]"
          >
            Experience College <br className="hidden md:block" />
            <span className="gradient-text">Like Never Before.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="max-w-2xl text-xl md:text-2xl text-textMuted mb-12 font-light"
          >
            Discover, register, and attend the most vibrant college events. From tech hackathons to cultural fests, manage everything seamlessly.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <Link to="/events" className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary hover:bg-primaryHover text-white text-lg font-medium transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/25 flex items-center justify-center group">
              Explore Events
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/register" className="w-full sm:w-auto px-8 py-4 rounded-full glass-card hover:bg-white/10 text-white text-lg font-medium transition-all flex items-center justify-center">
              Create an Account
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatBlock value="150+" label="Events Hosted" delay={0} />
            <StatBlock value="5k+" label="Active Students" delay={0.1} />
            <StatBlock value="20+" label="Departments" delay={0.2} />
            <StatBlock value="99%" label="Satisfaction" delay={0.3} />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Everything you need for <br/> <span className="text-primaryHover">perfect events</span>
            </motion.h2>
            <p className="text-xl text-textMuted max-w-2xl mx-auto">
              Our platform provides all the tools necessary for both organizers and attendees to have a flawless experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<CalendarDays className="h-8 w-8 text-primaryHover" />}
              title="Seamless Scheduling"
              description="Never miss an event with our smart calendar integration and timely push notifications directly to your device."
              delay={0}
            />
            <FeatureCard 
              icon={<Users className="h-8 w-8 text-purple-400" />}
              title="Community First"
              description="Connect with peers, form teams for hackathons, and build your college network effortlessly."
              delay={0.1}
            />
            <FeatureCard 
              icon={<Zap className="h-8 w-8 text-blue-400" />}
              title="Instant Registration"
              description="One-click RSVP to your favorite events with instant digital pass generation and QR code ticketing."
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* Trending Events Preview Section */}
      <section className="py-32 bg-surface/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-4">Upcoming Events</h2>
              <p className="text-textMuted">Don't miss out on what's happening this week.</p>
            </div>
            <Link to="/events" className="hidden md:flex items-center text-primaryHover hover:text-primary transition-colors font-medium">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Mock Event Cards */}
            <EventCard 
              title="Annual Tech Hackathon 2026"
              category="Technology"
              date="Oct 15, 2026"
              location="Main Auditorium"
              image="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop"
              delay={0}
            />
            <EventCard 
              title="Cultural Fest: Euphoria"
              category="Cultural"
              date="Oct 22, 2026"
              location="College Ground"
              image="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1974&auto=format&fit=crop"
              delay={0.1}
            />
            <EventCard 
              title="Startup Pitch Deck"
              category="Business"
              date="Nov 05, 2026"
              location="Seminar Hall A"
              image="https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=2070&auto=format&fit=crop"
              delay={0.2}
            />
          </div>
          
          <div className="mt-8 text-center md:hidden">
             <Link to="/events" className="inline-flex items-center text-primaryHover font-medium">
              View All Events <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to join the excitement?</h2>
          <p className="text-xl text-textMuted mb-10">Create your account today and unlock a world of opportunities, networking, and fun right on your campus.</p>
          <Link to="/register" className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-black font-semibold text-lg hover:bg-gray-100 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.3)]">
            Get Started Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

function StatBlock({ value, label, delay }: { value: string, label: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="flex flex-col"
    >
      <span className="text-4xl md:text-5xl font-bold text-white mb-2">{value}</span>
      <span className="text-textMuted uppercase tracking-wider text-sm font-medium">{label}</span>
    </motion.div>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="glass-card p-8 flex flex-col items-start relative group overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity transform translate-x-4 -translate-y-4 pointer-events-none">
        {icon}
      </div>
      <div className="p-4 bg-white/5 rounded-2xl mb-6 ring-1 ring-white/10">
        {icon}
      </div>
      <h3 className="text-2xl font-semibold mb-3">{title}</h3>
      <p className="text-textMuted leading-relaxed">{description}</p>
    </motion.div>
  );
}

function EventCard({ title, category, date, location, image, delay }: { title: string, category: string, date: string, location: string, image: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="glass-card overflow-hidden group cursor-pointer flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 z-20">
          <span className="px-3 py-1 text-xs font-medium bg-black/50 backdrop-blur-md text-white rounded-full border border-white/20">
            {category}
          </span>
        </div>
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold mb-3 group-hover:text-primaryHover transition-colors">{title}</h3>
        <div className="space-y-2 mt-auto">
          <div className="flex items-center text-textMuted text-sm">
            <Clock className="h-4 w-4 mr-2" />
            {date}
          </div>
          <div className="flex items-center text-textMuted text-sm">
            <MapPin className="h-4 w-4 mr-2" />
            {location}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
