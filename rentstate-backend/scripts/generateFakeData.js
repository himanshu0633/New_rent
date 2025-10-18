// backend/scripts/generateFakeData.js
const mongoose = require('mongoose');
const { faker } = require('@faker-js/faker');
const Property = require('../models/Property');
const User = require('../models/User');

// Connect to MongoDB (adjust your URL if needed)
mongoose.connect('mongodb://localhost:27017/your_database_name', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    // Create 100 fake properties
    const properties = [];
    for (let i = 0; i < 100; i++) {
      // Random user for agent and bookedBy
      const randomAgent = await User.aggregate([{ $sample: { size: 1 } }]);
      const randomBookedBy = Math.random() > 0.5 ? await User.aggregate([{ $sample: { size: 1 } }]) : null;

      properties.push({
        title: faker.lorem.words(3),
        description: faker.lorem.sentences(3),
        price: faker.commerce.price(1000, 1000000, 2),
        location: faker.address.city(),
        bedrooms: faker.datatype.number({ min: 1, max: 6 }),
        bathrooms: faker.datatype.number({ min: 1, max: 4 }),
        area: faker.datatype.number({ min: 50, max: 500 }), // area in square meters
        type: faker.random.arrayElement(['For Sale', 'For Rent']),
        category: faker.random.arrayElement(['Apartment', 'House', 'Villa', 'Condo']),
        images: [faker.image.imageUrl(), faker.image.imageUrl()],
        agent: randomAgent[0]._id,
        bookedBy: randomBookedBy ? randomBookedBy[0]._id : null,
      });
    }

    // Insert the properties into the database
    await Property.insertMany(properties);
    console.log('Fake properties have been inserted!');
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('Error connecting to the database:', err);
  });
