"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const page_controller_1 = require("../controllers/page.controller");
const auth_middleware_1 = __importDefault(require("../middlewares/auth.middleware"));
const router = (0, express_1.Router)();
router.get('/:slug', page_controller_1.getPage);
router.put('/:slug', auth_middleware_1.default, page_controller_1.upsertPage);
exports.default = router;
//# sourceMappingURL=page.routes.js.map