const review = {
  name: 'review',
  title: 'Review',
  type: 'document',
  fields: [
    {
      name: 'author',
      title: 'Author Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'avatar',
      title: 'Avatar URL',
      type: 'url',
    },
    {
      name: 'rating',
      title: 'Rating (1-5)',
      type: 'number',
      validation: (Rule: any) => Rule.min(1).max(5).required(),
    },
    {
      name: 'title',
      title: 'Review Title',
      type: 'string',
    },
    {
      name: 'content',
      title: 'Review Content',
      type: 'text',
      rows: 4,
    },
    {
      name: 'isVerified',
      title: 'Verified Visitor?',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'isPaidPromotion',
      title: 'Paid Promotion?',
      type: 'boolean',
      description: 'Was this a sponsored review?',
      initialValue: false,
    },
    {
      name: 'place',
      title: 'Place',
      type: 'reference',
      to: [{ type: 'place' }],
    },
    {
      name: 'helpful',
      title: 'Helpful Count',
      type: 'number',
      initialValue: 0,
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'author',
    },
  },
};

export default review;