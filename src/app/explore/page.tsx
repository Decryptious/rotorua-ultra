'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import Badge from '@/components/ui/Badge';

const Scene = dynamic(() => import('@/components/three/Scene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[70vh] flex items-center justify-center bg-[#0a0a0a]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-[#FF6B35] border-t-transparent rounded-full animate-spin" />
        <p className="text-white/60">Loading 3D Experience...</p>
      </div>
    </div>
  ),
});

export default function ExplorePage() {
  const places = [
    { name: 'Te Puia', slug: 'te-puia', lat: -38.136, lng: 176.249, isTrap: false },
    { name: 'Kuirau Park', slug: 'kuirau-park', lat: -38.143, lng: 176.251, isTrap: false },
    { name: 'Wai-O-Tapu', slug: 'wai-o-tapu', lat: -38.358, lng: 176.164, isTrap: false },
    { name: 'Redwoods', slug: 'redwoods', lat: -38.159, lng: 176.228, isTrap: true },
    { name: 'Polynesian Spa', slug: 'polynesian-spa', lat: -38.137, lng: 176.249, isTrap: false },
    { name: 'Lake Rotorua', slug: 'lake-rotorua', lat: -38.08, lng: 176.25, isTrap: false },
    { name: 'Lake Tikitapu', slug: 'lake-tikitapu', lat: -38.22, lng: 176.18, isTrap: false },
    { name: 'Lake Tarawera', slug: 'lake-tarawera', lat: -38.2, lng: 176.4, isTrap: false },
    { name: 'Mount Ngongotaha', slug: 'mount-ngongotaha', lat: -38.12, lng: 176.2, isTrap: false },
  ];

  return (
    <main className="pt-24 min-h-screen bg-[#0a0a0a]">
      <section className="px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <Badge variant="default" size="md" className="mb-4">
              Interactive Map
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Explore the <span className="text-gradient">Basin</span>
            </h1>
            <p className="text-lg text-white/60 max-w-xl mx-auto">
              Drag to rotate, scroll to zoom. Click on markers to discover places.
            </p>
          </motion.div>

          <div className="relative w-full h-[70vh] rounded-3xl overflow-hidden border border-white/10">
            <Scene
              places={places}
              onPlaceSelect={(slug) => console.log('Selected:', slug)}
            />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#16C172]" />
              <span className="text-white/60 text-sm">Worth Visiting</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#E63946]" />
              <span className="text-white/60 text-sm">Tourist Trap</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#00A8E8]" />
              <span className="text-white/60 text-sm">Lakes</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}