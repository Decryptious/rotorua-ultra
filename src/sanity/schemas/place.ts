const place = {
  name: 'place',
  title: 'Place',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Full Description',
      type: 'text',
      rows: 4,
    },
    {
      name: 'shortDescription',
      title: 'Short Description',
      type: 'string',
      validation: (Rule: any) => Rule.max(150),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Geothermal', value: 'geothermal' },
          { title: 'Nature', value: 'nature' },
          { title: 'Adventure', value: 'adventure' },
          { title: 'Culture', value: 'culture' },
          { title: 'Food', value: 'food' },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'isTrap',
      title: 'Is Tourist Trap?',
      type: 'boolean',
      description: 'Mark as true if this is an overpriced tourist trap',
      initialValue: false,
    },
    {
      name: 'price',
      title: 'Price (NZD)',
      type: 'number',
      description: 'Entry price in NZD. 0 = free',
    },
    {
      name: 'priceNote',
      title: 'Price Note',
      type: 'string',
      description: 'e.g., "Free entry, parking $5"',
    },
    {
      name: 'rating',
      title: 'Rating (1-5)',
      type: 'number',
      validation: (Rule: any) => Rule.min(1).max(5),
    },
    {
      name: 'reviewCount',
      title: 'Review Count',
      type: 'number',
      initialValue: 0,
    },
    {
      name: 'location',
      title: 'Location',
      type: 'object',
      fields: [
        { name: 'lat', title: 'Latitude', type: 'number' },
        { name: 'lng', title: 'Longitude', type: 'number' },
        { name: 'address', title: 'Address', type: 'string' },
      ],
    },
    {
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    },
    {
      name: 'highlights',
      title: 'Highlights',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'tips',
      title: 'Honest Tips',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'smellLevel',
      title: 'Smell Level (1-10)',
      type: 'number',
      validation: (Rule: any) => Rule.min(1).max(10),
      description: '10 = strongest sulphur smell',
    },
    {
      name: 'crowdLevel',
      title: 'Crowd Level',
      type: 'string',
      options: {
        list: [
          { title: 'Low', value: 'low' },
          { title: 'Medium', value: 'medium' },
          { title: 'High', value: 'high' },
        ],
      },
    },
    {
      name: 'openingHours',
      title: 'Opening Hours',
      type: 'string',
    },
    {
      name: 'website',
      title: 'Website',
      type: 'url',
    },
    {
      name: 'phone',
      title: 'Phone',
      type: 'string',
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'category',
      media: 'images.0',
    },
  },
};

export default place;