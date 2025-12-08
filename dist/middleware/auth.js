"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = __importDefault(require("../config"));
const auth = (...roles) => {
    return async (req, res, next) => {
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader || !authHeader.startsWith("Bearer ")) {
                return res.status(401).json({
                    success: false,
                    message: "No token provided"
                });
            }
            const token = authHeader.split(" ")[1];
            const decode = jsonwebtoken_1.default.verify(token, config_1.default.JWT_SECRET);
            req.user = decode;
            if (roles.length > 0 && !roles.includes(decode.role)) {
                return res.status(403).json({
                    success: false,
                    message: "Forbidden"
                });
            }
            next();
        }
        catch (err) {
            err.status(401).json({
                message: "Invalid or expired token",
                error: err.message
            });
        }
    };
};
exports.default = auth;
