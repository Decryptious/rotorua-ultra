import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url';

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'your-project-id';
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const apiVersion = '2024-01-01';

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: process.env.NODE_ENV === 'production',
  token: process.env.SANITY_API_TOKEN,
});

const builder = imageUrlBuilder(client);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export async function getPlaces() {
  return client.fetch(`
    *[_type == "place"] | order(rating desc) {
      _id,
      name,
      slug,
      description,
      shortDescription,
      category,
      isTrap,
      price,
      priceNote,
      rating,
      reviewCount,
      location,
      images,
      highlights,
      tips,
      smellLevel,
      crowdLevel,
      openingHours,
      website,
      phone
    }
  `);
}

export async function getPlace(slug: string) {
  return client.fetch(`
    *[_type == "place" && slug.current == $slug][0] {
      _id,
      name,
      slug,
      description,
      shortDescription,
      category,
      isTrap,
      price,
      priceNote,
      rating,
      reviewCount,
      location,
      images,
      highlights,
      tips,
      smellLevel,
      crowdLevel,
      openingHours,
      website,
      phone
    }
  `, { slug });
}

export async function getLakes() {
  return client.fetch(`
    *[_type == "lake"] | order(name asc) {
      _id,
      name,
      slug,
      description,
      type,
      depth,
      area,
      activities,
      waterQuality,
      location,
      images,
      bestTime,
      safetyNotes
    }
  `);
}

export async function getTrails() {
  return client.fetch(`
    *[_type == "trail"] | order(difficulty asc) {
      _id,
      name,
      slug,
      description,
      difficulty,
      distance,
      duration,
      elevation,
      type,
      location,
      images,
      highlights,
      warnings,
      gpxUrl
    }
  `);
}

export async function getReviews(placeId?: string) {
  const filter = placeId ? `&& place._ref == $placeId` : '';
  return client.fetch(`
    *[_type == "review" ${filter}] | order(createdAt desc) {
      _id,
      author,
      avatar,
      rating,
      title,
      content,
      isVerified,
      isPaidPromotion,
      place,
      createdAt,
      helpful
    }
  `, { placeId });
}

export async function getFeaturedContent() {
  return client.fetch(`
    {
      "featuredPlaces": *[_type == "place" && isTrap == false] | order(rating desc)[0...6] {
        _id,
        name,
        slug,
        shortDescription,
        category,
        price,
        rating,
        images
      },
      "traps": *[_type == "place" && isTrap == true][0...3] {
        _id,
        name,
        slug,
        shortDescription,
        price,
        rating,
        images
      },
      "lakes": *[_type == "lake"][0...5] {
        _id,
        name,
        slug,
        type,
        activities,
        images
      }
    }
  `);
}