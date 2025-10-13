"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Page_model_1 = __importDefault(require("../src/models/Page.model"));
const Blog_model_1 = __importDefault(require("../src/models/Blog.model"));
const User_model_1 = __importDefault(require("../src/models/User.model"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const config_1 = __importDefault(require("../src/config"));
const run = async () => {
    try {
        // Connect first
        await mongoose_1.default.connect(config_1.default.mongoUri);
        console.log('MongoDB connected for seeding');
        // Delete existing
        await Page_model_1.default.deleteMany({});
        await Blog_model_1.default.deleteMany({});
        await User_model_1.default.deleteMany({});
        // Insert default pages
        await Page_model_1.default.create([
            { slug: 'home', title: 'Home', content: '<h1>Welcome</h1><p>Homepage content</p>' },
            { slug: 'services', title: 'Our Services', content: '<ul><li>Service A</li><li>Service B</li></ul>' },
            { slug: 'about', title: 'About Us', content: '<p>About our company</p>' }
        ]);
        // Insert default blog
        await Blog_model_1.default.create([{ title: 'Welcome', slug: 'welcome', content: 'First blog post', summary: 'Intro post' }]);
        // Admin user
        const pw = await bcrypt_1.default.hash(process.env.ADMIN_PASSWORD || 'admin123', 10);
        await User_model_1.default.create({ email: process.env.ADMIN_EMAIL || 'admin@example.com', password: pw });
        console.log('Seeding completed!');
        process.exit(0);
    }
    catch (err) {
        console.error(err);
        process.exit(1);
    }
};
run();
