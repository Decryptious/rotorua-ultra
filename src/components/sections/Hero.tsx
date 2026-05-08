'use client';

import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Wind, Thermometer, ArrowRight, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="hero-glow left-1/4 top-1/4" />
        <div className="hero-glow right-1/4 bottom-1/4" style={{ background: 'radial-gradient(circle, rgba(0,168,232,0.1) 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
            <Sparkles className="w-4 h-4 text-[#FF6B35]" />
            <span className="text-sm text-white/80">New Zealand&apos;s Most Honest Guide</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-6xl md:text-8xl font-bold mb-6 leading-tight"
        >
          <span className="text-white">Discover the </span>
          <span className="text-gradient">Real Rotorua</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto mb-12"
        >
          No travel brochure fluff. Just the raw, geothermal truth—trap vs treasure,
          smell levels, and hidden gems locals actually love.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button size="lg" className="group">
            Explore the Map
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button variant="secondary" size="lg">
            Watch Video
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20 flex items-center justify-center gap-8"
        >
          <div className="glass rounded-2xl p-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Wind className="w-5 h-5 text-[#00A8E8]" />
              <span className="text-white/60 text-sm">Wind</span>
            </div>
            <div className="text-2xl font-bold text-white">12 km/h</div>
            <div className="text-xs text-white/40">SW direction</div>
          </div>

          <div className="glass rounded-2xl p-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Thermometer className="w-5 h-5 text-[#FF6B35]" />
              <span className="text-white/60 text-sm">Sulphur</span>
            </div>
            <div className="text-2xl font-bold text-white">6/10</div>
            <div className="text-xs text-white/40">Moderate smell</div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}