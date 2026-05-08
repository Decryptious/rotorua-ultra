'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Star, MapPin, DollarSign, AlertTriangle, Heart } from 'lucide-react';
import Card, { CardContent, CardDescription, CardTitle } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

const places = [
  {
    id: '1',
    name: 'Te Puia',
    slug: 'te-puia',
    description: 'World-famous geyser and Maori cultural center. Stunning but pricey.',
    shortDescription: 'World-famous geyser and Maori cultural center. Stunning but pricey.',
    category: 'geothermal',
    isTrap: false,
    price: 85,
    rating: 4.5,
    reviewCount: 2341,
    smellLevel: 7,
    crowdLevel: 'high' as const,
    location: { lat: -38.136, lng: 176.249, address: 'Hemo Street, Rotorua' },
    images: [{ url: 'https://images.unsplash.com/photo-1544122159-39c2121092f6?auto=format&fit=crop&q=80&w=800', alt: 'Te Puia' }],
    highlights: ['Pohutu Geyser', ' Maori culture', ' Kiwi house'],
    tips: ['Go early morning for fewer crowds', ' Book cultural show separately'],
  },
  {
    id: '2',
    name: 'Kuirau Park',
    slug: 'kuirau-park',
    description: 'Free geothermal area with boiling mud pools. Locals favorite!',
    shortDescription: 'Free geothermal area with boiling mud pools. Locals favorite!',
    category: 'geothermal',
    isTrap: false,
    price: 0,
    rating: 4.8,
    reviewCount: 892,
    smellLevel: 9,
    crowdLevel: 'low' as const,
    location: { lat: -38.143, lng: 176.251, address: 'Kuirau Road, Rotorua' },
    images: [{ url: 'https://images.unsplash.com/photo-1605806616949-1e87b487bc2a?auto=format&fit=crop&q=80&w=800', alt: 'Kuirau Park' }],
    highlights: ['Free entry', 'Boiling mud pools', 'Walking tracks'],
    tips: ['Wear old shoes - ground can be hot', 'Best at sunrise'],
  },
  {
    id: '3',
    name: 'Redwoods Treewalk',
    slug: 'redwoods-treewalk',
    description: 'Elevated walk through ancient redwoods. Beautiful but expensive.',
    shortDescription: 'Elevated walk through ancient redwoods. Beautiful but expensive.',
    category: 'nature',
    isTrap: true,
    price: 45,
    rating: 4.2,
    reviewCount: 1567,
    smellLevel: 2,
    crowdLevel: 'medium' as const,
    location: { lat: -38.159, lng: 176.228, address: 'Long Mile Road, Rotorua' },
    images: [{ url: 'https://images.unsplash.com/photo-1589118949245-7d38baf380d6?auto=format&fit=crop&q=80&w=800', alt: 'Redwoods' }],
    highlights: ['Giant redwoods', 'Elevated path', 'Photo opportunities'],
    tips: ['Skip if on a budget - free trails nearby are just as good'],
  },
  {
    id: '4',
    name: 'Wai-O-Tapu Thermal Wonderland',
    slug: 'wai-o-tapu',
    description: 'Stunning thermal area with Champagne Pool and vibrant colors.',
    shortDescription: 'Stunning thermal area with Champagne Pool and vibrant colors.',
    category: 'geothermal',
    isTrap: false,
    price: 39,
    rating: 4.7,
    reviewCount: 3421,
    smellLevel: 8,
    crowdLevel: 'medium' as const,
    location: { lat: -38.358, lng: 176.164, address: 'Wai-O-Tapu Road, Rotorua' },
    images: [{ url: 'https://images.unsplash.com/photo-1569263979104-865ab7dd8d17?auto=format&fit=crop&q=80&w=800', alt: 'Wai-O-Tapu' }],
    highlights: ['Champagne Pool', 'Devil\'s Bath', 'Lady Knox Geyser'],
    tips: ['Allow 2-3 hours', 'Arrive early for best photos'],
  },
  {
    id: '5',
    name: 'Lake Tarawera',
    slug: 'lake-tarawera',
    description: 'Stunning volcanic lake with great fishing and kayaking.',
    shortDescription: 'Stunning volcanic lake with great fishing and kayaking.',
    category: 'nature',
    isTrap: false,
    price: 0,
    rating: 4.9,
    reviewCount: 567,
    smellLevel: 1,
    crowdLevel: 'low' as const,
    location: { lat: -38.2, lng: 176.4, address: 'Lake Tarawera' },
    images: [{ url: 'https://images.unsplash.com/photo-1590502160462-0943627038e9?auto=format&fit=crop&q=80&w=800', alt: 'Lake Tarawera' }],
    highlights: ['Mount Tarawera views', 'Fishing', 'Kayaking'],
    tips: ['Best viewed from the boat launch', 'Bring fishing gear'],
  },
  {
    id: '6',
    name: 'Polynesian Spa',
    slug: 'polynesian-spa',
    description: 'Luxury geothermal spa. Expensive but worth it for relaxation.',
    shortDescription: 'Luxury geothermal spa. Expensive but worth it for relaxation.',
    category: 'wellness',
    isTrap: false,
    price: 65,
    rating: 4.6,
    reviewCount: 2134,
    smellLevel: 5,
    crowdLevel: 'high' as const,
    location: { lat: -38.137, lng: 176.249, address: 'Hinemoa Street, Rotorua' },
    images: [{ url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800', alt: 'Polynesian Spa' }],
    highlights: ['Geothermal pools', 'Lake views', 'Massages'],
    tips: ['Book in advance', 'Try the private pools'],
  },
];

export default function PlacesPage() {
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
              All Places
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Explore <span className="text-gradient">Rotorua</span>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              From geothermal wonders to hidden local gems—we&apos;ve rated every spot honestly.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {places.map((place, index) => (
              <motion.div
                key={place.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover className="group h-full">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl">
                    <Image
                      src={place.images[0].url}
                      alt={place.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    
                    <div className="absolute top-4 left-4">
                      <Badge variant={place.isTrap ? 'trap' : 'treasure'}>
                        {place.isTrap ? (
                          <>
                            <AlertTriangle className="w-3 h-3 mr-1" />
                            Tourist Trap
                          </>
                        ) : (
                          <>
                            <Heart className="w-3 h-3 mr-1" />
                            Worth It
                          </>
                        )}
                      </Badge>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2">
                        <Badge variant="info" size="sm">
                          {place.category}
                        </Badge>
                        <Badge variant="default" size="sm">
                          Smell: {place.smellLevel}/10
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <CardContent>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-[#FF6B35] fill-[#FF6B35]" />
                        <span className="text-white font-medium">{place.rating}</span>
                        <span className="text-white/40 text-sm">({place.reviewCount})</span>
                      </div>
                      <div className="flex items-center gap-1 text-white/60">
                        <DollarSign className="w-4 h-4" />
                        <span className="font-medium text-white">
                          {place.price === 0 ? 'Free' : `$${place.price}`}
                        </span>
                      </div>
                    </div>

                    <CardTitle className="group-hover:text-[#FF6B35] transition-colors">
                      {place.name}
                    </CardTitle>

                    <CardDescription>{place.shortDescription}</CardDescription>

                    <div className="flex items-center gap-2 text-white/40 text-sm mt-4 pt-4 border-t border-white/10">
                      <MapPin className="w-4 h-4" />
                      <span className="truncate">{place.location.address}</span>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button size="sm" className="flex-1">
                        View Details
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MapPin className="w-4 h-4" />
                      </Button>
                    </div>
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