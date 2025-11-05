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
// ✅ Allowed origins — add all frontends that will access your API
const allowedOrigins = [
    'https://nphub-frontend-production.up.railway.app', // Production frontend
    'http://localhost:1234', // Local dev
    'http://localhost:3000', // (Optional) if using Next.js locally
];
// ✅ Configure CORS safely
app.use((0, cors_1.default)({
    origin: (origin, callback) => {
        // Allow requests with no Origin (Postman, mobile apps, server-side)
        if (!origin)
            return callback(null, true);
        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        else {
            console.warn(`❌ Blocked by CORS: ${origin}`);
            return callback(new Error('CORS not allowed for this origin'));
        }
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true, // Allow cookies and Authorization headers
}));
// ✅ Handle preflight requests globally
app.options('*', (0, cors_1.default)());
// ✅ Middleware
app.use(express_1.default.json());
app.use((0, morgan_1.default)('dev'));
// ✅ Routes
app.use('/api/blogs', blog_routes_js_1.default);
app.use('/api/auth', auth_routes_js_1.default);
app.use('/api/products', product_routes_js_1.default);
app.use('/api/customers', customer_routes_js_1.default);
// ✅ Error handling
app.use(error_middleware_js_1.default);
exports.default = app;
//# sourceMappingURL=app.js.map