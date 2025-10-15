"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const blog_controller_1 = require("../controllers/blog.controller");
const auth_middleware_1 = __importDefault(require("../middlewares/auth.middleware"));
const router = (0, express_1.Router)();
router.get('/', blog_controller_1.listBlogs);
router.get('/:slug', blog_controller_1.getBlog);
router.post('/create', auth_middleware_1.default, blog_controller_1.createBlog);
router.put('/:slug', auth_middleware_1.default, blog_controller_1.updateBlog);
router.delete('/:id', auth_middleware_1.default, blog_controller_1.deleteBlog);
exports.default = router;
//# sourceMappingURL=blog.routes.js.map