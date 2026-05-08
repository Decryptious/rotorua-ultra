'use client';

import dynamic from 'next/dynamic';
import Hero from '@/components/sections/Hero';
import TrapVsTreasure from '@/components/sections/TrapVsTreasure';
import useSmoothScroll from '@/hooks/useSmoothScroll';
import { places } from '@/data/places';

const Scene = dynamic(() => import('@/components/three/Scene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[600px] flex items-center justify-center bg-[#0a0a0a]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-[#FF6B35] border-t-transparent rounded-full animate-spin" />
        <p className="text-white/60">Loading 3D Experience...</p>
      </div>
    </div>
  ),
});

export default function Home() {
  useSmoothScroll();

  const scenePlaces = places.map(place => ({
    name: place.name,
    slug: place.slug,
    lat: place.location.lat,
    lng: place.location.lng,
    isTrap: place.isTrap,
    category: place.category,
  }));

  return (
    <main>
      <Hero />

      <section className="relative py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Interactive 3D Basin
            </h2>
            <p className="text-white/60">
              Explore Rotorua&apos;s lakes, trails and geothermal areas in 3D. Drag to rotate, scroll to zoom, hover for info!
            </p>
          </div>
          <div className="relative w-full h-[600px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <Scene places={scenePlaces} />
          </div>
          
          {/* Legend */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#16C172]" />
              <span className="text-white/60 text-sm">Worth Visiting</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#E63946]" />
              <span className="text-white/60 text-sm">Tourist Trap</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FF6B35]" />
              <span className="text-white/60 text-sm">Geothermal</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#00A8E8]" />
              <span className="text-white/60 text-sm">Lakes</span>
            </div>
          </div>
        </div>
      </section>

      <TrapVsTreasure />

      <section className="py-24 px-6 bg-gradient-to-b from-[#0a0a0a] to-[#1A1A2E]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Explore?
          </h2>
          <p className="text-xl text-white/60 mb-8">
            Get the honest guide to Rotorua&apos;s best experiences—no fluff, just truth.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#map"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#FF6B35] to-[#FF8F65] text-white font-medium rounded-xl hover:shadow-lg hover:shadow-[#FF6B35]/25 transition-all duration-300"
            >
              Explore the Map
            </a>
            <a
              href="/places"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 border border-white/20 text-white font-medium rounded-xl hover:bg-white/20 transition-all duration-300"
            >
              Browse All Places
            </a>
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🌋</span>
              <div>
                <span className="text-lg font-bold text-white">Rotorua</span>
                <span className="text-[#FF6B35] text-sm ml-1">Ultra</span>
              </div>
            </div>
            <p className="text-white/40 text-sm">
              Built with care by Te Mana. No ads, just honest guides.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}