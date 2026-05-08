'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Mountain, Clock, TrendingUp, MapPin, Navigation, AlertTriangle } from 'lucide-react';
import Card, { CardContent, CardDescription, CardTitle } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Gallery from '@/components/ui/Gallery';
import { trails } from '@/data/places';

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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {trails.map((trail, index) => (
              <motion.div
                key={trail.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover className="group h-full overflow-hidden">
                  {/* Gallery */}
                  <div className="relative">
                    <Gallery 
                      images={trail.images} 
                      className="rounded-t-2xl"
                    />
                    
                    <div className="absolute top-4 left-4">
                      <Badge variant={difficultyColors[trail.difficulty]} size="md">
                        <Mountain className="w-3 h-3 mr-1" />
                        {trail.difficulty.charAt(0).toUpperCase() + trail.difficulty.slice(1)}
                      </Badge>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-4 text-white/80 text-sm bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2">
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

                  <CardContent className="p-6">
                    <CardTitle className="group-hover:text-[#FF6B35] transition-colors text-2xl mb-2">
                      {trail.name}
                    </CardTitle>

                    <CardDescription className="text-base mb-4">
                      {trail.description}
                    </CardDescription>

                    {/* Trail info */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="default" size="sm">
                        {trail.type === 'loop' ? 'Loop Trail' : trail.type === 'out-and-back' ? 'Out & Back' : 'Point to Point'}
                      </Badge>
                      <Badge variant="default" size="sm">
                        {trail.location.startPoint}
                      </Badge>
                    </div>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {trail.highlights.map((highlight, i) => (
                        <Badge key={i} variant="info" size="sm">
                          {highlight}
                        </Badge>
                      ))}
                    </div>

                    {/* Warning */}
                    {trail.warnings.length > 0 && (
                      <div className="flex items-center gap-2 mb-4 p-3 rounded-lg bg-[#F59E0B]/10 border border-[#F59E0B]/20">
                        <AlertTriangle className="w-4 h-4 text-[#F59E0B] flex-shrink-0" />
                        <span className="text-sm text-[#F59E0B]">{trail.warnings[0]}</span>
                      </div>
                    )}

                    <Button className="w-full" size="md">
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