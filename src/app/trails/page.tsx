'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Mountain, Clock, TrendingUp, MapPin, Navigation, AlertTriangle } from 'lucide-react';
import Card, { CardContent, CardDescription, CardTitle } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

const trails = [
  {
    id: '1',
    name: 'Redwoods (Whakarewarewa) Loop',
    slug: 'redwoods-loop',
    description: 'Giant California redwoods with elevated walkway through the canopy.',
    shortDescription: 'Giant California redwoods with elevated walkway through the canopy.',
    difficulty: 'easy' as const,
    distance: 5.4,
    duration: 1.5,
    elevation: 50,
    type: 'loop' as const,
    location: { lat: -38.159, lng: 176.228, startPoint: 'Redwoods Discovery Centre' },
    images: [{ url: 'https://images.unsplash.com/photo-1589118949245-7d38baf380d6?auto=format&fit=crop&q=80&w=800', alt: 'Redwoods' }],
    highlights: ['Giant trees', 'Bird watching', 'Canopy views'],
    warnings: ['Can get busy on weekends'],
  },
  {
    id: '2',
    name: 'Mount Ngongotaha Summit',
    slug: 'mount-ngongotaha',
    description: 'Steep climb to amazing 360-degree views of Rotorua and the lakes.',
    shortDescription: 'Steep climb to amazing 360-degree views of Rotorua and the lakes.',
    difficulty: 'hard' as const,
    distance: 8.2,
    duration: 3.5,
    elevation: 450,
    type: 'out-and-back' as const,
    location: { lat: -38.12, lng: 176.2, startPoint: 'Mount Ngongotaha Car Park' },
    images: [{ url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800', alt: 'Mount Ngongotaha' }],
    highlights: ['Panoramic views', 'Waterfalls', 'Native forest'],
    warnings: ['Steep in sections', 'Can be muddy'],
  },
  {
    id: '3',
    name: 'Lake Tikitapu Circuit',
    slug: 'lake-tikitapu-circuit',
    description: 'Scenic walk around the blue volcanic lake with mountain views.',
    shortDescription: 'Scenic walk around the blue volcanic lake with mountain views.',
    difficulty: 'easy' as const,
    distance: 4.5,
    duration: 1,
    elevation: 20,
    type: 'loop' as const,
    location: { lat: -38.22, lng: 176.18, startPoint: 'Lake Tikitapu Car Park' },
    images: [{ url: 'https://images.unsplash.com/photo-1590502160462-0943627038e9?auto=format&fit=crop&q=80&w=800', alt: 'Lake Tikitapu' }],
    highlights: ['Lake views', 'Swimming access', 'Picnic areas'],
    warnings: ['Watch for cyclists'],
  },
  {
    id: '4',
    name: 'Waimangu Thermal Walk',
    slug: 'waimangu-thermal',
    description: 'World&apos;s newest geothermal system - incredible colors and steam.',
    shortDescription: 'World\'s newest geothermal system - incredible colors and steam.',
    difficulty: 'moderate' as const,
    distance: 3.2,
    duration: 1.5,
    elevation: 80,
    type: 'point-to-point' as const,
    location: { lat: -38.28, lng: 176.13, startPoint: 'Waimangu Visitor Centre' },
    images: [{ url: 'https://images.unsplash.com/photo-1605806616949-1e87b487bc2a?auto=format&fit=crop&q=80&w=800', alt: 'Waimangu' }],
    highlights: ['Hot streams', 'Fumarole', 'Unique ecosystem'],
    warnings: ['Stay on path - unstable ground'],
  },
  {
    id: '5',
    name: 'Tarawera Trail',
    slug: 'tarawera-trail',
    description: 'Challenging backcountry trail through native forest to Lake Tarawera.',
    shortDescription: 'Challenging backcountry trail through native forest to Lake Tarawera.',
    difficulty: 'expert' as const,
    distance: 15.8,
    duration: 6,
    elevation: 300,
    type: 'point-to-point' as const,
    location: { lat: -38.25, lng: 176.35, startPoint: 'Lake Tarawera Outlet' },
    images: [{ url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800', alt: 'Tarawera' }],
    highlights: ['Remote wilderness', 'Waterfalls', 'Lake views'],
    warnings: ['Expert only', 'No facilities', 'Check weather'],
  },
];

const difficultyColors = {
  easy: 'success',
  moderate: 'warning',
  hard: 'danger',
  expert: 'trap',
} as const;

export default function TrailsPage() {
  return (
    <main className="pt-24 min-h-screen bg-[#0a0a0a]">
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <Badge variant="default" size="md" className="mb-4">
              Hiking Trails
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Explore on <span className="text-gradient">Foot</span>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              From easy lake walks to expert mountain climbs—find your perfect trail.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trails.map((trail, index) => (
              <motion.div
                key={trail.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover className="group h-full">
                  <div className="relative aspect-video overflow-hidden rounded-t-2xl">
                    <Image
                      src={trail.images[0].url}
                      alt={trail.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    
                    <div className="absolute top-4 left-4">
                      <Badge variant={difficultyColors[trail.difficulty]} size="md">
                        <Mountain className="w-3 h-3 mr-1" />
                        {trail.difficulty.charAt(0).toUpperCase() + trail.difficulty.slice(1)}
                      </Badge>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-3 text-white/80 text-sm">
                        <span className="flex items-center gap-1">
                          <Navigation className="w-4 h-4" />
                          {trail.distance}km
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {trail.duration}h
                        </span>
                        <span className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" />
                          {trail.elevation}m
                        </span>
                      </div>
                    </div>
                  </div>

                  <CardContent>
                    <CardTitle className="group-hover:text-[#FF6B35] transition-colors">
                      {trail.name}
                    </CardTitle>

                    <CardDescription className="mt-2">{trail.description}</CardDescription>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {trail.highlights.slice(0, 3).map((highlight, i) => (
                        <Badge key={i} variant="default" size="sm">
                          {highlight}
                        </Badge>
                      ))}
                    </div>

                    {trail.warnings.length > 0 && (
                      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/10">
                        <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />
                        <span className="text-sm text-[#F59E0B]">{trail.warnings[0]}</span>
                      </div>
                    )}

                    <Button className="w-full mt-4" size="sm">
                      View Trail Details
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}