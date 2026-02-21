const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const products = [
      { name: 'Dragon Fruit', price: 180, description: 'Tropical pink fruit', category: 'Fruits', image: '/assets/Dragon Fruit.png' },
      { name: 'Passion Fruit', price: 150, description: 'Tangy tropical fruit', category: 'Fruits', image: '/assets/Passion Fruit.png' },
      { name: 'Milk', price: 50, description: 'Fresh milk', category: 'Dairy', image: '/assets/Truffle Brie.png' },
      // Add more as needed
    ];

    await Product.insertMany(products);
    console.log('Products seeded');
  } catch (error) {
    console.error(error);
  } finally {
    mongoose.connection.close();
  }
};

seedProducts();