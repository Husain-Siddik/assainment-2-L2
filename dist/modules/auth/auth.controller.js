"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const auth_services_1 = require("./auth.services");
const signin = async (req, res) => {
    const { email, password } = req.body;
    try {
        const result = await auth_services_1.authServices.singin(email, password);
        //delete result.password
        res.status(200).json({
            "success": true,
            "message": "Login successful",
            "data": result
        });
    }
    catch (error) {
        res.status(500).json({
            "success": false,
            "message": error.message,
        });
    }
};
exports.authController = {
    signin
};
