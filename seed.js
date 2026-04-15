import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Post from './models/Post.js';

dotenv.config();

const posts = [
  { 
    title: 'Mastering Express.js: A Comprehensive Guide', 
    content: 'Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. It facilitates the rapid development of Node based Web Applications. In this article, we explore the core concepts of Express, including middleware, routing, and template engines. Whether you are a beginner or looking to refine your skills, understanding how Express handles requests and responses is crucial for modern web development.',
    category: 'Backend',
    date: '2024-03-15',
    author: 'Alex Rivers',
    image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&q=80',
    icon: 'server'
  },
  { 
    title: 'The Rise of AI in Modern Software Engineering', 
    content: 'Artificial Intelligence is no longer just a buzzword; it is fundamentally changing how we write, test, and deploy code. From GitHub Copilot to advanced automated testing tools, AI is enhancing developer productivity and enabling more complex systems to be built with fewer errors. We discuss the implications of AI integration in the SDLC and what developers should focus on to stay relevant in an AI-driven industry.',
    category: 'Technology',
    date: '2024-03-20',
    author: 'Sarah Chen',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    icon: 'cpu'
  },
  { 
    title: 'CSS Grid vs Flexbox: When to Use Which?', 
    content: 'Layout design on the web has come a long way. While Flexbox is excellent for one-dimensional layouts (either a row or a column), CSS Grid is designed for two-dimensional layouts (both rows and columns). Choosing between them depends on the complexity of your design. This post breaks down practical examples where Grid shines and where Flexbox remains the superior choice for alignment and distribution.',
    category: 'Frontend',
    date: '2024-03-22',
    author: 'Jordan Smith',
    image: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&q=80',
    icon: 'layout'
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');
    
    await Post.deleteMany({});
    console.log('Cleared existing posts');
    
    await Post.insertMany(posts);
    console.log('Seeded database with initial posts');
    
    mongoose.connection.close();
    console.log('Seeding complete, connection closed.');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
