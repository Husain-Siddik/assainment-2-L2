"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authServices = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const db_1 = require("../../config/db");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = __importDefault(require("../../config"));
const singin = async (email, password) => {
    const result = await db_1.pool.query(`
        SELECT * FROM users WHERE email=$1
        `, [email]);
    if (result.rows.length == 0) {
        return null;
    }
    const user = result.rows[0];
    const match = await bcryptjs_1.default.compare(password, user.password);
    if (!match) {
        return false;
    }
    const secret = config_1.default.JWT_SECRET;
    const token = jsonwebtoken_1.default.sign({ name: user.name, email: user.email, role: user.role }, secret, { expiresIn: '10h' });
    //*password remove from userdata
    delete user.password;
    return { token, user };
};
exports.authServices = {
    singin
};
