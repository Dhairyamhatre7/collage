import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, MapPin, Clock } from 'lucide-react';
import { useEventsStore } from '../store/eventsStore';

export default function EventsPage() {
  const { events, fetchEvents, isLoading } = useEventsStore();

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">All Events</h1>
        <p className="text-textMuted text-lg">Discover and register for upcoming events.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {isLoading ? (
          <div className="col-span-full text-center py-20 text-textMuted text-xl flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mr-3"></div>
            Loading events...
          </div>
        ) : events.length > 0 ? (
          events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-card overflow-hidden group cursor-pointer flex flex-col h-full hover:ring-2 hover:ring-primary/50 transition-all"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={"https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop"} 
                  alt={event.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 text-xs font-medium bg-black/50 backdrop-blur-md text-white rounded-full border border-white/20">
                    Event
                  </span>
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primaryHover transition-colors">{event.title}</h3>
                <p className="text-textMuted text-sm mb-4 line-clamp-2">{event.description}</p>
                <div className="space-y-2 mt-auto">
                  <div className="flex items-center text-textMuted text-sm">
                    <Clock className="h-4 w-4 mr-2 text-primary/70" />
                    {new Date(event.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center text-textMuted text-sm">
                    <MapPin className="h-4 w-4 mr-2 text-primary/70" />
                    {event.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full text-center py-20 glass-card">
            <CalendarDays className="h-16 w-16 mx-auto text-textMuted/50 mb-4" />
            <h3 className="text-xl font-medium text-white mb-2">No Events Found</h3>
            <p className="text-textMuted">Check back later for new upcoming events.</p>
          </div>
        )}
      </div>
    </div>
  );
}
