'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { AlertTriangle, Star, MapPin, DollarSign } from 'lucide-react';
import Card, { CardContent, CardDescription, CardTitle } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

interface Place {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  isTrap: boolean;
}

const samplePlaces: Place[] = [
  {
    id: '1',
    name: 'Te Puia',
    slug: 'te-puia',
    shortDescription: 'World-famous geyser and Maori cultural center. Stunning but pricey.',
    category: 'geothermal',
    price: 85,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1544122159-39c2121092f6?auto=format&fit=crop&q=80&w=800',
    isTrap: false,
  },
  {
    id: '2',
    name: 'Kuirau Park',
    slug: 'kuirau-park',
    shortDescription: 'Free geothermal area with boiling mud pools. Locals favorite!',
    category: 'geothermal',
    price: 0,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1605806616949-1e87b487bc2a?auto=format&fit=crop&q=80&w=800',
    isTrap: false,
  },
  {
    id: '3',
    name: 'Redwoods Treewalk',
    slug: 'redwoods-treewalk',
    shortDescription: 'Elevated walk through ancient redwoods. Beautiful but expensive.',
    category: 'nature',
    price: 45,
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1589118949245-7d38baf380d6?auto=format&fit=crop&q=80&w=800',
    isTrap: true,
  },
  {
    id: '4',
    name: 'Lake Tikitapu',
    slug: 'lake-tikitapu',
    shortDescription: 'Crystal clear volcanic lake. Perfect for swimming in summer.',
    category: 'nature',
    price: 0,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1590502160462-0943627038e9?auto=format&fit=crop&q=80&w=800',
    isTrap: false,
  },
];

export default function TrapVsTreasure() {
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
          {samplePlaces.map((place, index) => (
            <motion.div
              key={place.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card hover className="group h-full">
                <div className="relative aspect-video overflow-hidden rounded-t-2xl">
                  <Image
                    src={place.image}
                    alt={place.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-3 right-3">
                    <Badge variant={place.isTrap ? 'trap' : 'treasure'}>
                      {place.isTrap ? (
                        <>
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          Tourist Trap
                        </>
                      ) : (
                        <>
                          <Star className="w-3 h-3 mr-1" />
                          Hidden Gem
                        </>
                      )}
                    </Badge>
                  </div>
                </div>

                <CardContent>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="info" size="sm">
                      {place.category}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 text-[#FF6B35] fill-[#FF6B35]" />
                      <span className="text-white font-medium">{place.rating}</span>
                    </div>
                  </div>

                  <CardTitle className="group-hover:text-[#FF6B35] transition-colors">
                    {place.name}
                  </CardTitle>

                  <CardDescription>{place.shortDescription}</CardDescription>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-1 text-white/60">
                      <DollarSign className="w-4 h-4" />
                      <span className="font-medium text-white">
                        {place.price === 0 ? 'Free' : `$${place.price} NZD`}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-white/40 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>View on map</span>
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