const trail = {
  name: 'trail',
  title: 'Trail',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Trail Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
    },
    {
      name: 'difficulty',
      title: 'Difficulty',
      type: 'string',
      options: {
        list: [
          { title: 'Easy', value: 'easy' },
          { title: 'Moderate', value: 'moderate' },
          { title: 'Hard', value: 'hard' },
          { title: 'Expert', value: 'expert' },
        ],
      },
    },
    {
      name: 'distance',
      title: 'Distance (km)',
      type: 'number',
    },
    {
      name: 'duration',
      title: 'Duration (hours)',
      type: 'number',
      description: 'Estimated hiking time in hours',
    },
    {
      name: 'elevation',
      title: 'Elevation Gain (m)',
      type: 'number',
    },
    {
      name: 'type',
      title: 'Trail Type',
      type: 'string',
      options: {
        list: [
          { title: 'Loop', value: 'loop' },
          { title: 'Out and Back', value: 'out-and-back' },
          { title: 'Point to Point', value: 'point-to-point' },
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
        { name: 'startPoint', title: 'Start Point', type: 'string' },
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
      name: 'warnings',
      title: 'Warnings',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'gpxUrl',
      title: 'GPX File URL',
      type: 'url',
      description: 'Link to GPX file for navigation',
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'difficulty',
      media: 'images.0',
    },
  },
};

export default trail;