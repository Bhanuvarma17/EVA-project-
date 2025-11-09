const mongoose = require('mongoose');
const Testimonial = require('../models/Testimonial');
require('dotenv').config();

const sampleTestimonials = [
  {
    name: 'Sarah Johnson',
    eventType: 'Birthday Party',
    rating: 5,
    comment: 'EVA Surprises made my 30th birthday absolutely magical! Every detail was perfect, and the surprise element was executed flawlessly. The decorations, the food, and the overall atmosphere exceeded all my expectations. Highly recommend!',
    date: new Date('2024-01-15'),
    approved: true
  },
  {
    name: 'Michael Chen',
    eventType: 'Anniversary',
    rating: 5,
    comment: 'They organized the most beautiful surprise anniversary party for my parents\' 50th wedding anniversary. The attention to detail and creativity was outstanding. My parents were completely surprised and overwhelmed with joy. Thank you!',
    date: new Date('2024-02-20'),
    approved: true
  },
  {
    name: 'Emily Rodriguez',
    eventType: 'Engagement Party',
    rating: 5,
    comment: 'The engagement surprise party was beyond amazing! The team at EVA Surprises understood our vision perfectly and brought it to life. Our friends and family are still talking about it months later.',
    date: new Date('2024-03-10'),
    approved: true
  },
  {
    name: 'David Thompson',
    eventType: 'Graduation',
    rating: 5,
    comment: 'My daughter\'s graduation surprise was incredible! They coordinated everything so smoothly and made it a truly memorable day. The personalized touches made all the difference.',
    date: new Date('2024-04-05'),
    approved: true
  },
  {
    name: 'Lisa Anderson',
    eventType: 'Retirement Party',
    rating: 5,
    comment: 'We wanted to give our colleague a retirement party to remember, and EVA Surprises delivered! The surprise was perfectly timed, and the celebration was elegant and heartfelt. Absolutely wonderful!',
    date: new Date('2024-05-12'),
    approved: true
  },
  {
    name: 'James Wilson',
    eventType: 'Baby Shower',
    rating: 5,
    comment: 'The baby shower they organized was adorable and so well thought out. Every detail from the decorations to the games was perfect. Our expecting friends were so touched!',
    date: new Date('2024-06-18'),
    approved: true
  }
];

const seedTestimonials = async () => {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/eva-surprises';
    
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing testimonials (optional - remove if you want to keep existing ones)
    // await Testimonial.deleteMany({});
    // console.log('Cleared existing testimonials');

    // Insert sample testimonials
    const inserted = await Testimonial.insertMany(sampleTestimonials);
    console.log(`Successfully seeded ${inserted.length} testimonials`);

    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding testimonials:', error);
    process.exit(1);
  }
};

seedTestimonials();

