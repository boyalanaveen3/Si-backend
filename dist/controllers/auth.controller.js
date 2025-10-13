"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_model_1 = __importDefault(require("../models/User.model"));
const config_1 = __importDefault(require("../config"));
const register = async (req, res) => {
    const { email, password } = req.body;
    const existing = await User_model_1.default.findOne({ email });
    if (existing)
        return res.status(400).json({ message: 'Already exists' });
    const hash = await bcrypt_1.default.hash(password, 10);
    const user = await User_model_1.default.create({ email, password: hash });
    res.status(201).json({ message: 'ok', data: { id: user._id } });
};
exports.register = register;
const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User_model_1.default.findOne({ email });
    if (!user)
        return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await bcrypt_1.default.compare(password, user.password);
    if (!ok)
        return res.status(401).json({ message: 'Invalid credentials' });
    const token = jsonwebtoken_1.default.sign({ sub: user._id, role: user.role }, config_1.default.jwtSecret, { expiresIn: '7d' });
    res.json({ token });
};
exports.login = login;
//# sourceMappingURL=auth.controller.js.map