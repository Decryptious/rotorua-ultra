const lake = {
  name: 'lake',
  title: 'Lake',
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
      title: 'Description',
      type: 'text',
      rows: 4,
    },
    {
      name: 'type',
      title: 'Lake Type',
      type: 'string',
      options: {
        list: [
          { title: 'Volcanic', value: 'volcanic' },
          { title: 'Glacial', value: 'glacial' },
          { title: 'Reservoir', value: 'reservoir' },
        ],
      },
    },
    {
      name: 'depth',
      title: 'Max Depth (meters)',
      type: 'number',
    },
    {
      name: 'area',
      title: 'Area (hectares)',
      type: 'number',
    },
    {
      name: 'activities',
      title: 'Activities',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          'Swimming',
          'Kayaking',
          'Fishing',
          'Hiking',
          'Camping',
          'Scenic Drive',
          'Photography',
          'Water Skiing',
        ],
      },
    },
    {
      name: 'waterQuality',
      title: 'Water Quality',
      type: 'string',
      options: {
        list: [
          { title: 'Excellent', value: 'excellent' },
          { title: 'Good', value: 'good' },
          { title: 'Fair', value: 'fair' },
        ],
      },
    },
    {
      name: 'location',
      title: 'Location',
      type: 'object',
      fields: [
        { name: 'lat', title: 'Latitude', type: 'number' },
        { name: 'lng', title: 'Longitude', type: 'number' },
      ],
    },
    {
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    },
    {
      name: 'bestTime',
      title: 'Best Time to Visit',
      type: 'string',
    },
    {
      name: 'safetyNotes',
      title: 'Safety Notes',
      type: 'text',
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'type',
      media: 'images.0',
    },
  },
};

export default lake;