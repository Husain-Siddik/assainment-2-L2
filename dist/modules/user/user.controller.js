"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usercontrollers = void 0;
const user_services_1 = require("./user.services");
const createuser = async (req, res) => {
    const { name, email, password, phone, role } = req.body;
    try {
        const result = await user_services_1.userServices.createuser(name, email, password, phone, role);
        const createduser = result.rows[0];
        delete createduser.password;
        res.status(201).json({
            "success": true,
            "message": "User registered successfully",
            "data": createduser
        });
    }
    catch (error) {
        res.status(500).json({
            "success": false,
            "message": error.message,
        });
    }
};
const getAlluser = async (req, res) => {
    try {
        const result = await user_services_1.userServices.getAllUser();
        const data = result.rows;
        const finalData = data.map(({ password, ...rest }) => rest);
        res.status(200).json({
            "success": true,
            "message": "Users retrieved successfully",
            "data": finalData
        });
    }
    catch (error) {
        res.status(500).json({
            "success": false,
            "message": error.message,
        });
    }
};
const getSingeluser = async (req, res) => {
    try {
        const result = await user_services_1.userServices.getSingelUser(req.params.userId);
        const data = result.rows[0];
        delete data.password;
        // const finalData = data.map(({ password, ...rest }) => rest);
        if (result.rows.length == 0) {
            res.status(200).json({
                "success": false,
                "message": "User not found ",
            });
        }
        else {
            res.status(200).json({
                "success": true,
                "message": "User retrieved successfully",
                "data": data
            });
        }
    }
    catch (error) {
        res.status(500).json({
            "success": false,
            "message": error.message,
        });
    }
};
const deleteuser = async (req, res) => {
    try {
        const result = await user_services_1.userServices.deleteUser(req.params.userId);
        if (result.rowCount == 0) {
            res.status(200).json({
                "success": false,
                "message": "User not found ",
            });
        }
        else {
            res.status(200).json({
                "success": true,
                "message": "User deleted successfully",
            });
        }
    }
    catch (error) {
        res.status(500).json({
            "success": false,
            "message": error.message,
        });
    }
};
const updateUser = async (req, res) => {
    try {
        const { name, email, phone, role } = req.body;
        const User = req.user;
        const targetUserId = req.params.userId;
        const loginUser = await user_services_1.userServices.getUserByEmail(User.email);
        if (loginUser.rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid user",
            });
        }
        const loggedInUser = loginUser.rows[0];
        //?  update own profile
        if (loggedInUser.role === "customer") {
            if (loggedInUser.id != targetUserId) {
                return res.status(403).json({
                    success: false,
                    message: "You are not allowed to update another user's profile",
                });
            }
            const result = await user_services_1.userServices.updateUser(name, email, phone, loggedInUser.role, loggedInUser.id);
            const userData = result.rows[0];
            delete userData.password;
            return res.status(200).json({
                success: true,
                message: "Your profile updated successfully",
                data: userData
            });
        }
        //* Admin  update anyone
        if (loggedInUser.role === "admin") {
            const result = await user_services_1.userServices.updateUser(name, email, phone, role, targetUserId);
            const data = result.rows[0];
            delete data.password;
            if (result.rows.length == 0) {
                return res.status(200).json({
                    success: false,
                    message: "User not found",
                });
            }
            return res.status(200).json({
                success: true,
                message: "User updated successfully",
                data: data
            });
        }
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.usercontrollers = {
    getAlluser,
    createuser,
    getSingeluser,
    updateUser,
    deleteuser
};
