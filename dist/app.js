"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
const blog_routes_js_1 = __importDefault(require("./routes/blog.routes.js"));
const auth_routes_js_1 = __importDefault(require("./routes/auth.routes.js"));
const product_routes_js_1 = __importDefault(require("./routes/product.routes.js"));
const customer_routes_js_1 = __importDefault(require("./routes/customer.routes.js"));
const error_middleware_js_1 = __importDefault(require("./middlewares/error.middleware.js"));
const app = (0, express_1.default)();
const allowedOrigins = [
    'https://nphub-frontend-production.up.railway.app', // ✅ your deployed frontend
    'http://localhost:1234', // local dev
    'http://localhost:3000', // optional for Next.js
];
app.use((0, cors_1.default)({
    origin: (origin, callback) => {
        if (!origin)
            return callback(null, true); // allow Postman, SSR, etc.
        // normalize (remove trailing slashes)
        const normalizedOrigin = origin.replace(/\/$/, '');
        if (allowedOrigins.includes(normalizedOrigin)) {
            return callback(null, true);
        }
        console.warn(`❌ Blocked by CORS: ${origin}`);
        return callback(new Error('CORS not allowed for this origin'));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
}));
// Handle preflight requests properly
app.options('*', (0, cors_1.default)());
// Core middlewares
app.use(express_1.default.json());
app.use((0, morgan_1.default)('dev'));
// Routes
app.use('/api/blogs', blog_routes_js_1.default);
app.use('/api/auth', auth_routes_js_1.default);
app.use('/api/products', product_routes_js_1.default);
app.use('/api/customers', customer_routes_js_1.default);
// Error middleware
app.use(error_middleware_js_1.default);
exports.default = app;
//# sourceMappingURL=app.js.map