'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Waves, Anchor, Camera, Thermometer, Wind } from 'lucide-react';
import Card, { CardContent, CardDescription, CardTitle } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Gallery from '@/components/ui/Gallery';
import { lakes } from '@/data/places';

const typeColors = {
  volcanic: 'info',
  glacial: 'success',
  reservoir: 'default',
  'hot spring': 'warning',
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
  Sailing: Anchor,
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {lakes.map((lake, index) => (
              <motion.div
                key={lake.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover className="group h-full overflow-hidden">
                  {/* Gallery */}
                  <div className="relative">
                    <Gallery 
                      images={lake.images} 
                      className="rounded-t-2xl"
                    />
                    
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
                  </div>

                  <CardContent className="p-6">
                    <CardTitle className="group-hover:text-[#FF6B35] transition-colors text-2xl mb-2">
                      {lake.name}
                    </CardTitle>

                    <CardDescription className="text-base mb-4">
                      {lake.description}
                    </CardDescription>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-white/10 mb-4">
                      <div className="flex items-center gap-2">
                        <Thermometer className="w-4 h-4 text-[#FF6B35]" />
                        <span className="text-white/60 text-sm">Depth:</span>
                        <span className="text-white font-medium">{lake.depth}m</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Waves className="w-4 h-4 text-[#00A8E8]" />
                        <span className="text-white/60 text-sm">Area:</span>
                        <span className="text-white font-medium">{lake.area}ha</span>
                      </div>
                    </div>

                    {/* Activities */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {lake.activities.map((activity, i) => {
                        const Icon = activityIcons[activity] || Camera;
                        return (
                          <Badge key={i} variant="default" size="sm">
                            <Icon className="w-3 h-3 mr-1" />
                            {activity}
                          </Badge>
                        );
                      })}
                    </div>

                    {/* Best time & Safety */}
                    <div className="space-y-2 mb-4">
                      <p className="text-sm text-white/60">
                        <span className="text-white/40">Best time:</span> {lake.bestTime}
                      </p>
                      <p className="text-sm text-white/60">
                        <span className="text-white/40">Safety:</span> {lake.safetyNotes}
                      </p>
                    </div>

                    <Button className="w-full" size="md">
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