'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Star, MapPin, DollarSign, AlertTriangle, Heart, Clock, Users } from 'lucide-react';
import Card, { CardContent, CardDescription, CardTitle } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Gallery from '@/components/ui/Gallery';
import { places } from '@/data/places';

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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {places.map((place, index) => (
              <motion.div
                key={place.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover className="group h-full overflow-hidden">
                  {/* Gallery */}
                  <div className="relative">
                    <Gallery 
                      images={place.images} 
                      className="rounded-t-2xl"
                    />
                    
                    <div className="absolute top-4 left-4 z-10">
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
                  </div>

                  <CardContent>
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="info" size="sm">
                        {place.category}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-[#FF6B35] fill-[#FF6B35]" />
                        <span className="text-white font-medium">{place.rating}</span>
                        <span className="text-white/40 text-sm">({place.reviewCount})</span>
                      </div>
                    </div>

                    <CardTitle className="group-hover:text-[#FF6B35] transition-colors text-2xl">
                      {place.name}
                    </CardTitle>

                    <CardDescription className="mt-2 text-base">
                      {place.shortDescription}
                    </CardDescription>

                    <div className="grid grid-cols-2 gap-4 mt-4 py-4 border-t border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-[#16C172]" />
                        <span className="text-white font-medium">
                          {place.price === 0 ? 'Free' : `$${place.price}`}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {[...Array(10)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-1.5 h-3 rounded-full ${
                                i < place.smellLevel ? 'bg-[#FF6B35]' : 'bg-white/20'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-white/60 text-sm">Smell</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#00A8E8]" />
                        <span className="text-white/60 text-sm capitalize">{place.crowdLevel} crowd</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-white/40" />
                        <span className="text-white/60 text-sm">{place.reviewCount} reviews</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-white/40 text-sm mt-4">
                      <MapPin className="w-4 h-4" />
                      <span className="truncate">{place.location.address}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {place.highlights.slice(0, 3).map((highlight, i) => (
                        <Badge key={i} variant="default" size="sm">
                          {highlight}
                        </Badge>
                      ))}
                    </div>

                    <Button className="w-full mt-6" size="md">
                      View Full Details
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