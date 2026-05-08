'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { AlertTriangle, Star, MapPin, DollarSign, Heart } from 'lucide-react';
import Card, { CardContent, CardDescription, CardTitle } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Gallery from '@/components/ui/Gallery';
import { places } from '@/data/places';

export default function TrapVsTreasure() {
  const featuredPlaces = places.slice(0, 4);

  return (
    <section className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="default" size="md" className="mb-4">
            Honest Reviews
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Trap vs <span className="text-gradient">Treasure</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            We call it like we see it. Here&apos;s what&apos;s actually worth your time—and what&apos;s just tourist bait.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredPlaces.map((place, index) => (
            <motion.div
              key={place.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card hover className="group h-full overflow-hidden">
                {/* Gallery for each card */}
                <div className="relative">
                  <div className="aspect-[4/3] overflow-hidden rounded-t-2xl">
                    <motion.div
                      key={place.id}
                      className="absolute inset-0"
                    >
                      <Image
                        src={place.images[0].url}
                        alt={place.images[0].alt}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        priority={index < 2}
                      />
                    </motion.div>
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  
                  <div className="absolute top-3 left-3">
                    <Badge variant={place.isTrap ? 'trap' : 'treasure'}>
                      {place.isTrap ? (
                        <>
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          Tourist Trap
                        </>
                      ) : (
                        <>
                          <Heart className="w-3 h-3 mr-1" />
                          Hidden Gem
                        </>
                      )}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="info" size="sm">
                      {place.category}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 text-[#FF6B35] fill-[#FF6B35]" />
                      <span className="text-white font-medium">{place.rating}</span>
                    </div>
                  </div>

                  <CardTitle className="group-hover:text-[#FF6B35] transition-colors text-lg">
                    {place.name}
                  </CardTitle>

                  <CardDescription className="text-sm mt-1">
                    {place.shortDescription}
                  </CardDescription>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10">
                    <div className="flex items-center gap-1 text-white/60">
                      <DollarSign className="w-4 h-4" />
                      <span className="font-medium text-white">
                        {place.price === 0 ? 'Free' : `$${place.price} NZD`}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-white/40 text-sm">
                      <MapPin className="w-4 h-4" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}