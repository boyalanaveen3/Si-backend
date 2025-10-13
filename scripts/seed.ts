import mongoose from 'mongoose';
import Page from '../src/models/Page.model';
import Blog from '../src/models/Blog.model';
import User from '../src/models/User.model';
import bcrypt from 'bcrypt';
import config from '../src/config';

const run = async () => {
  try {
    // Connect first
    await mongoose.connect(config.mongoUri);
    console.log('MongoDB connected for seeding');

    // Delete existing
    await Page.deleteMany({});
    await Blog.deleteMany({});
    await User.deleteMany({});

    // Insert default pages
    await Page.create([
      { slug: 'home', title: 'Home', content: '<h1>Welcome</h1><p>Homepage content</p>' },
      { slug: 'services', title: 'Our Services', content: '<ul><li>Service A</li><li>Service B</li></ul>' },
      { slug: 'about', title: 'About Us', content: '<p>About our company</p>' }
    ]);

    // Insert default blog
    await Blog.create([{ title: 'Welcome', slug: 'welcome', content: 'First blog post', summary: 'Intro post' }]);

    // Admin user
    const pw = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 10);
    await User.create({ email: process.env.ADMIN_EMAIL || 'admin@example.com', password: pw });

    console.log('Seeding completed!');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();
