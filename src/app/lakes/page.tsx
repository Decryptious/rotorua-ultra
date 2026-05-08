'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Waves, Anchor, Camera, Wind, Thermometer } from 'lucide-react';
import Card, { CardContent, CardDescription, CardTitle } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

const lakes = [
  {
    id: '1',
    name: 'Lake Rotorua',
    slug: 'lake-rotorua',
    description: 'The largest lake in the Rotorua area, known for its geothermal influences and historic Māori settlements.',
    type: 'volcanic' as const,
    depth: 16,
    area: 7900,
    activities: ['Fishing', 'Kayaking', 'Sailing', 'Scenic drive'],
    waterQuality: 'good' as const,
    location: { lat: -38.08, lng: 176.25 },
    images: [{ url: 'https://images.unsplash.com/photo-1590502160462-0943627038e9?auto=format&fit=crop&q=80&w=800', alt: 'Lake Rotorua' }],
    bestTime: 'Summer months for water activities',
    safetyNotes: 'Be aware of changing weather conditions. Check for algae warnings.',
  },
  {
    id: '2',
    name: 'Lake Tikitapu (Blue Lake)',
    slug: 'lake-tikitapu',
    description: 'Stunning crystal-clear volcanic lake with vibrant blue water. Perfect for swimming and photography.',
    type: 'volcanic' as const,
    depth: 27,
    area: 145,
    activities: ['Swimming', 'Kayaking', 'Fishing', 'Photography'],
    waterQuality: 'excellent' as const,
    location: { lat: -38.22, lng: 176.18 },
    images: [{ url: 'https://images.unsplash.com/photo-1507697364665-69eec30ea71e?auto=format&fit=crop&q=80&w=800', alt: 'Lake Tikitapu' }],
    bestTime: 'Summer (December - March) for swimming',
    safetyNotes: 'No lifeguards - swim at your own risk. Watch for underwater hazards.',
  },
  {
    id: '3',
    name: 'Lake Tarawera',
    slug: 'lake-tarawera',
    description: 'Remote volcanic lake with stunning views of Mount Tarawera. Great for fishing and wilderness camping.',
    type: 'volcanic' as const,
    depth: 53,
    area: 3900,
    activities: ['Fishing', 'Kayaking', 'Camping', 'Hiking'],
    waterQuality: 'excellent' as const,
    location: { lat: -38.2, lng: 176.4 },
    images: [{ url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800', alt: 'Lake Tarawera' }],
    bestTime: 'Year-round for fishing, Summer for camping',
    safetyNotes: 'Remote area - come prepared. No facilities. Check weather forecast.',
  },
  {
    id: '4',
    name: 'Lake Okareka',
    slug: 'lake-okareka',
    description: 'Peaceful lake with hot springs nearby. Popular for kayaking and watching the sunset.',
    type: 'volcanic' as const,
    depth: 21,
    area: 140,
    activities: ['Kayaking', 'Swimming', 'Photography', 'Hot pools'],
    waterQuality: 'good' as const,
    location: { lat: -38.25, lng: 176.32 },
    images: [{ url: 'https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?auto=format&fit=crop&q=80&w=800', alt: 'Lake Okareka' }],
    bestTime: 'Sunrise and sunset for photography',
    safetyNotes: 'Check algae levels in summer. Some areas have private property.',
  },
  {
    id: '5',
    name: 'Lake Rotoiti',
    slug: 'lake-rotoiti',
    description: 'Connected to Lake Rotorua via the Ohau Channel. Known for its beautiful sunsets and wildlife.',
    type: 'volcanic' as const,
    depth: 14,
    area: 340,
    activities: ['Boating', 'Fishing', 'Bird watching', 'Swimming'],
    waterQuality: 'good' as const,
    location: { lat: -38.04, lng: 176.32 },
    images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800', alt: 'Lake Rotoiti' }],
    bestTime: 'Spring and autumn for bird watching',
    safetyNotes: 'Watch for submerged logs when boating. Strong winds can appear suddenly.',
  },
  {
    id: '6',
    name: 'Lake Rotomā',
    slug: 'lake-rotoma',
    description: 'Small, peaceful lake surrounded by native forest. Great for a quiet escape.',
    type: 'volcanic' as const,
    depth: 17,
    area: 210,
    activities: ['Fishing', 'Kayaking', 'Walking', 'Relaxation'],
    waterQuality: 'excellent' as const,
    location: { lat: -38.28, lng: 176.55 },
    images: [{ url: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&q=80&w=800', alt: 'Lake Rotomā' }],
    bestTime: 'Any time for peace and quiet',
    safetyNotes: 'Limited facilities - bring everything you need.',
  },
];

const typeColors = {
  volcanic: 'info',
  glacial: 'success',
  reservoir: 'default',
} as const;

const qualityColors = {
  excellent: 'treasure',
  good: 'success',
  fair: 'warning',
} as const;

const activityIcons: Record<string, typeof Waves> = {
  Swimming: Waves,
  Kayaking: Waves,
  Fishing: Anchor,
  Photography: Camera,
  'Scenic drive': Camera,
  Camping: Anchor,
  Hiking: Camera,
  'Bird watching': Camera,
  Boating: Anchor,
};

export default function LakesPage() {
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
              Lakes & Water
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Discover the <span className="text-gradient">Lakes</span>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              From volcanic blue lakes to peaceful fishing spots—find your perfect water escape.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lakes.map((lake, index) => (
              <motion.div
                key={lake.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover className="group h-full">
                  <div className="relative aspect-video overflow-hidden rounded-t-2xl">
                    <Image
                      src={lake.images[0].url}
                      alt={lake.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    
                    <div className="absolute top-4 left-4">
                      <Badge variant={typeColors[lake.type]} size="md">
                        <Waves className="w-3 h-3 mr-1" />
                        {lake.type.charAt(0).toUpperCase() + lake.type.slice(1)}
                      </Badge>
                    </div>

                    <div className="absolute top-4 right-4">
                      <Badge variant={qualityColors[lake.waterQuality]} size="md">
                        {lake.waterQuality.charAt(0).toUpperCase() + lake.waterQuality.slice(1)} water
                      </Badge>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-3 text-white/80 text-sm">
                        <span className="flex items-center gap-1">
                          <Thermometer className="w-4 h-4" />
                          Depth: {lake.depth}m
                        </span>
                        <span className="flex items-center gap-1">
                          <Waves className="w-4 h-4" />
                          {lake.area}ha
                        </span>
                      </div>
                    </div>
                  </div>

                  <CardContent>
                    <CardTitle className="group-hover:text-[#FF6B35] transition-colors">
                      {lake.name}
                    </CardTitle>

                    <CardDescription className="mt-2">{lake.description}</CardDescription>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {lake.activities.map((activity, i) => {
                        const Icon = activityIcons[activity] || Waves;
                        return (
                          <Badge key={i} variant="default" size="sm">
                            <Icon className="w-3 h-3 mr-1" />
                            {activity}
                          </Badge>
                        );
                      })}
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/10">
                      <p className="text-sm text-white/60">
                        <span className="text-white/40">Best time:</span> {lake.bestTime}
                      </p>
                    </div>

                    <Button className="w-full mt-4" size="sm">
                      Explore Lake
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